import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { test } from "node:test";

const database = { queries: 0, rows: [], error: null, cookie: undefined };
globalThis[Symbol.for("trilbit.admin-auth-test")] = database;
const mocks = {
	"server-only": "export {}",
	"next/headers": `export const cookies = async () => ({
		get: () => globalThis[Symbol.for('trilbit.admin-auth-test')].cookie,
	});`,
	"./db": `export const db = {
	async $queryRaw() {
		const state = globalThis[Symbol.for('trilbit.admin-auth-test')];
		state.queries++;
		if (state.error) throw state.error;
		return state.rows;
	},
	async $executeRaw(strings, salt, passwordHash, username, previousSalt, previousHash) {
		const state = globalThis[Symbol.for('trilbit.admin-auth-test')];
		const [row] = state.rows;
		if (!strings[0].includes('UPDATE "AdminCredential"')) throw new Error('Unexpected query');
		if (row.username !== username || row.salt !== previousSalt || row.passwordHash !== previousHash) return 0;
		state.rows = [{ username, salt, passwordHash }];
		return 1;
	} };`,
};
const hooks = registerHooks({
	resolve(specifier, context, next) {
		if (Object.hasOwn(mocks, specifier))
			return {
				url: `data:text/javascript,${encodeURIComponent(mocks[specifier])}`,
				shortCircuit: true,
			};
		return next(specifier, context);
	},
});
const {
	adminCredentialsMatch,
	adminSession,
	adminToken,
	readAdminCredentials,
	replaceAdminPassword,
} = await import("../src/server/admin-auth.ts");
hooks.deregister();

test("o painel aproveita a configuração salva ou oferece o primeiro acesso quando a senha do ambiente é curta", async (t) => {
	const keys = [
		"NODE_ENV",
		"ADMIN_USERNAME",
		"ADMIN_PASSWORD",
		"ADMIN_SETUP_TOKEN",
	];
	const original = Object.fromEntries(
		keys.map((key) => [key, process.env[key]]),
	);
	t.after(() => {
		for (const [key, value] of Object.entries(original)) {
			if (value === undefined) delete process.env[key];
			else process.env[key] = value;
		}
	});
	process.env.NODE_ENV = "production";
	process.env.ADMIN_USERNAME = "admin";
	process.env.ADMIN_PASSWORD = "curta-de-teste";
	delete process.env.ADMIN_SETUP_TOKEN;
	const setup = await readAdminCredentials();
	assert.deepEqual(setup, { mode: "setup", weakEnvironmentPassword: true });
	assert.equal(await adminCredentialsMatch(setup, "admin", "admin"), false);
	process.env.ADMIN_SETUP_TOKEN = "token-temporario-exclusivo-de-teste";
	assert.equal(
		await adminCredentialsMatch(setup, "admin", process.env.ADMIN_SETUP_TOKEN),
		true,
	);
	database.cookie = adminToken(setup);
	assert.equal(await adminSession(setup), "setup");
	process.env.ADMIN_SETUP_TOKEN = "segundo-token-exclusivo-de-teste";
	assert.equal(await adminSession(setup), null);
	assert.equal(
		await adminCredentialsMatch(setup, "admin", "curta-de-teste"),
		false,
	);

	database.rows = [
		{ username: "administrador", salt: "00", passwordHash: "fixture" },
	];
	assert.equal((await readAdminCredentials()).mode, "stored");

	process.env.ADMIN_PASSWORD = "senha-de-ambiente-com-16-caracteres";
	assert.equal((await readAdminCredentials()).mode, "environment");
	assert.equal(database.queries, 2);

	delete process.env.ADMIN_PASSWORD;
	database.error = Object.assign(new Error("detalhe privado"), {
		meta: { code: "42P01" },
	});
	const log = t.mock.method(console, "error", () => {});
	assert.deepEqual(await readAdminCredentials(), { mode: "unavailable" });
	assert.equal(log.mock.calls[0].arguments.at(-1), "42P01");
	assert.ok(!log.mock.calls[0].arguments.includes("detalhe privado"));
});

test("trocar a senha exige a atual e substitui o token da sessão", async () => {
	const { scryptSync } = await import("node:crypto");
	const current = "senha-atual-de-teste";
	const password = "senha-nova-exclusiva-de-teste";
	const salt = "9c".repeat(16);
	const credential = {
		mode: "stored",
		username: "gestor-local",
		salt,
		passwordHash: scryptSync(current, Buffer.from(salt, "hex"), 64).toString(
			"hex",
		),
	};
	database.rows = [credential];
	database.cookie = adminToken(credential);
	assert.equal(await adminSession(credential), "admin");

	assert.equal(
		await replaceAdminPassword(credential, "incorreta", password),
		null,
	);
	assert.equal(await replaceAdminPassword(credential, current, current), null);
	const [updated, concurrent] = await Promise.all([
		replaceAdminPassword(credential, current, password),
		replaceAdminPassword(credential, current, password),
	]);
	const saved = updated ?? concurrent;
	assert.ok(saved);
	assert.equal(Boolean(updated) && Boolean(concurrent), false);
	assert.equal(await adminSession(saved), null);
	assert.equal(
		await adminCredentialsMatch(saved, credential.username, current),
		false,
	);
	assert.equal(
		await adminCredentialsMatch(saved, credential.username, password),
		true,
	);
	database.cookie = adminToken(saved);
	assert.equal(await adminSession(saved), "admin");
});
