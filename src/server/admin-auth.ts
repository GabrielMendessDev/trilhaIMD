import "server-only";

import {
	createHash,
	createHmac,
	randomBytes,
	scrypt,
	timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { db } from "./db";

export const adminCookie = "trilbit-admin";
const sessionSeconds = { admin: 8 * 60 * 60, setup: 15 * 60 };
const globalAuth = globalThis as typeof globalThis & {
	trilbitAdminKey?: Buffer;
};
const derive = promisify(scrypt);

type StoredCredential = {
	username: string;
	salt: string;
	passwordHash: string;
};
type StoredAdmin = { mode: "stored" } & StoredCredential;
type AdminCredentials =
	| { mode: "setup"; weakEnvironmentPassword: boolean }
	| { mode: "unavailable" }
	| { mode: "environment"; username: string; password: string }
	| StoredAdmin;

export async function readAdminCredentials(): Promise<AdminCredentials> {
	const username = process.env.ADMIN_USERNAME?.trim();
	const password = process.env.ADMIN_PASSWORD;
	const usingTemporaryDefaults = username === "admin" && password === "admin";
	const weakEnvironmentPassword = Boolean(
		username &&
			password?.trim() &&
			!usingTemporaryDefaults &&
			process.env.NODE_ENV === "production" &&
			password.length < 16,
	);
	if (
		username &&
		password?.trim() &&
		!usingTemporaryDefaults &&
		!weakEnvironmentPassword
	)
		return { mode: "environment", username, password };
	try {
		const [saved] = await db.$queryRaw<StoredCredential[]>`
			SELECT username, salt, "passwordHash" FROM "AdminCredential" WHERE id = 1
		`;
		return saved
			? { mode: "stored", ...saved }
			: { mode: "setup", weakEnvironmentPassword };
	} catch (error) {
		const failure = error as { code?: string; meta?: { code?: string } } | null;
		console.error(
			"Falha ao consultar as credenciais administrativas.",
			error instanceof Error ? error.name : "Erro desconhecido",
			failure?.meta?.code ?? failure?.code ?? "",
		);
		return { mode: "unavailable" };
	}
}

const digest = (value: string) => createHash("sha256").update(value).digest();
const equal = (left: string, right: string) =>
	timingSafeEqual(digest(left), digest(right));

async function hashPassword(password: string, salt: string) {
	return (
		(await derive(password, Buffer.from(salt, "hex"), 64)) as Buffer
	).toString("hex");
}

export async function adminCredentialsMatch(
	expected: AdminCredentials,
	username: string,
	password: string,
) {
	if (
		expected.mode === "unavailable" ||
		username.length > 256 ||
		password.length > 1024
	)
		return false;
	if (expected.mode === "stored") {
		const hash = await hashPassword(password, expected.salt);
		return (
			equal(username, expected.username) && equal(hash, expected.passwordHash)
		);
	}
	if (expected.mode === "setup") {
		const setupPassword = adminSetupPassword();
		return (
			setupPassword !== null &&
			equal(username, "admin") &&
			equal(password, setupPassword)
		);
	}
	const userMatch = equal(username, expected.username);
	const passMatch = equal(password, expected.password);
	return userMatch && passMatch;
}

export function adminSetupRequiresToken() {
	return (
		process.env.NODE_ENV === "production" ||
		Boolean(process.env.ADMIN_SETUP_TOKEN)
	);
}

function adminSetupPassword() {
	if (!adminSetupRequiresToken()) return "admin";
	const token = process.env.ADMIN_SETUP_TOKEN;
	return token && token.length >= 24 && token.length <= 1024 ? token : null;
}

export function adminSetupAvailable() {
	return adminSetupPassword() !== null;
}

function validAdminPassword(username: string, password: string) {
	return (
		password.length >= 16 &&
		password.length <= 1024 &&
		Boolean(password.trim()) &&
		username !== password
	);
}

async function newStoredCredential(
	username: string,
	password: string,
): Promise<StoredAdmin> {
	const salt = randomBytes(16).toString("hex");
	const passwordHash = await hashPassword(password, salt);
	return { mode: "stored", username, salt, passwordHash };
}

export async function initializeAdmin(username: string, password: string) {
	if (
		username.length < 3 ||
		username.length > 128 ||
		!validAdminPassword(username, password)
	)
		return null;

	const credential = await newStoredCredential(username, password);
	const inserted = await db.$executeRaw`
		INSERT INTO "AdminCredential" (id, username, salt, "passwordHash")
		VALUES (1, ${username}, ${credential.salt}, ${credential.passwordHash})
		ON CONFLICT (id) DO NOTHING
	`;
	return inserted === 1 ? credential : null;
}

export async function replaceAdminPassword(
	credential: StoredAdmin,
	currentPassword: string,
	password: string,
) {
	if (
		!validAdminPassword(credential.username, password) ||
		currentPassword === password ||
		!(await adminCredentialsMatch(
			credential,
			credential.username,
			currentPassword,
		))
	)
		return null;

	const updated = await newStoredCredential(credential.username, password);
	const changed = await db.$executeRaw`
		UPDATE "AdminCredential"
		SET salt = ${updated.salt}, "passwordHash" = ${updated.passwordHash}
		WHERE id = 1 AND username = ${credential.username}
			AND salt = ${credential.salt} AND "passwordHash" = ${credential.passwordHash}
	`;
	return changed === 1 ? updated : null;
}

function scope(expected: AdminCredentials) {
	if (expected.mode === "unavailable") return null;
	if (expected.mode === "setup") return adminSetupAvailable() ? "setup" : null;
	return "admin";
}

function sign(expected: AdminCredentials, expiry: number) {
	globalAuth.trilbitAdminKey ??= randomBytes(32);
	const secret = process.env.AUTH_SECRET || globalAuth.trilbitAdminKey;
	const payload =
		expected.mode === "environment"
			? ["trilbit-admin", expiry, expected.username, expected.password]
			: expected.mode === "stored"
				? [
						"trilbit-admin",
						"stored",
						expiry,
						expected.username,
						expected.passwordHash,
					]
				: ["trilbit-admin", "setup", expiry, adminSetupPassword()];
	return createHmac("sha256", secret)
		.update(JSON.stringify(payload))
		.digest("hex");
}

export function adminToken(expected: AdminCredentials) {
	const kind = scope(expected);
	if (!kind) throw new Error("Painel administrativo indisponível.");
	const maxAge = sessionSeconds[kind];
	const expires = Math.floor(Date.now() / 1000) + maxAge;
	return { value: `${expires}.${sign(expected, expires)}`, maxAge };
}

export async function adminSession(expected: AdminCredentials) {
	const value = (await cookies()).get(adminCookie)?.value;
	const kind = scope(expected);
	if (!kind || !value || !/^\d{10}\.[a-f0-9]{64}$/.test(value)) return null;
	const expiry = Number(value.slice(0, 10));
	const now = Math.floor(Date.now() / 1000);
	if (expiry <= now || expiry > now + sessionSeconds[kind]) return null;
	return equal(value.slice(11), sign(expected, expiry)) ? kind : null;
}
