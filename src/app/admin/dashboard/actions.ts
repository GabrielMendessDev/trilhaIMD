"use server";
// Victor esteve aqui

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
	adminCookie,
	adminCredentialsMatch,
	adminSession,
	adminToken,
	initializeAdmin,
	readAdminCredentials,
	replaceAdminPassword,
} from "~/server/admin-auth";

const dashboard = "/admin/dashboard";
const cookieOptions = {
	httpOnly: true,
	sameSite: "strict",
	secure: process.env.NODE_ENV === "production",
	path: dashboard,
} as const;

async function setAdminSession(credentials: Parameters<typeof adminToken>[0]) {
	const { value, maxAge } = adminToken(credentials);
	(await cookies()).set(adminCookie, value, { ...cookieOptions, maxAge });
}

export async function enterAdmin(form: FormData) {
	const username = form.get("username");
	const password = form.get("password");
	const credentials = await readAdminCredentials();
	if (
		typeof username !== "string" ||
		typeof password !== "string" ||
		!(await adminCredentialsMatch(credentials, username, password))
	) {
		await new Promise((resolve) => setTimeout(resolve, 350));
		redirect(`${dashboard}?erro=1`);
	}
	await setAdminSession(credentials);
	redirect(dashboard);
}

export async function completeAdminSetup(form: FormData) {
	const credentials = await readAdminCredentials();
	if ((await adminSession(credentials)) !== "setup") redirect(dashboard);
	const username = form.get("username");
	const password = form.get("password");
	if (
		typeof username !== "string" ||
		typeof password !== "string" ||
		password !== form.get("confirmPassword")
	) {
		redirect(`${dashboard}?erro=setup`);
	}
	const saved = await initializeAdmin(username.trim(), password);
	if (!saved) redirect(`${dashboard}?erro=setup`);
	await setAdminSession(saved);
	redirect(dashboard);
}

export async function changeAdminPassword(form: FormData) {
	const credentials = await readAdminCredentials();
	if (
		credentials.mode !== "stored" ||
		(await adminSession(credentials)) !== "admin"
	)
		redirect(dashboard);

	const current = form.get("currentPassword");
	const password = form.get("password");
	const retry = `${dashboard}?senha=alterar&erro=senha`;
	if (
		typeof current !== "string" ||
		typeof password !== "string" ||
		password !== form.get("confirmPassword")
	)
		redirect(retry);

	const updated = await replaceAdminPassword(credentials, current, password);
	if (!updated) redirect(retry);
	await setAdminSession(updated);
	redirect(`${dashboard}?senha=alterada`);
}

export async function leaveAdmin() {
	(await cookies()).set(adminCookie, "", { ...cookieOptions, maxAge: 0 });
	redirect(dashboard);
}
