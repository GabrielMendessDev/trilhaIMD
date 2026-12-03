import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "../generated/prisma/index.js";
import { openBrowser, until } from "./browser-client.mjs";

assert.equal(process.env.TRILBIT_DISPOSABLE_TEST, "1");
const origin = new URL(process.env.TRILBIT_TEST_URL).origin;
assert.equal(new URL(origin).hostname, "127.0.0.1");
assert.equal(new URL(process.env.DATABASE_URL).hostname, "127.0.0.1");
assert.equal(process.env.ADMIN_USERNAME, "");
assert.equal(process.env.ADMIN_PASSWORD, "");
const setupToken = process.env.ADMIN_SETUP_TOKEN;
assert.ok(setupToken?.length >= 24);
const url = `${origin}/admin/dashboard`;

test("primeiro acesso protege as métricas, exige a troca e invalida o login temporário", {
	timeout: 120000,
}, async () => {
	const db = new PrismaClient();
	let browser;
	try {
		const warm = await fetch(url);
		assert.equal(warm.status, 200);
		await warm.arrayBuffer();
		browser = await openBrowser();
		const { evaluate, go, send } = browser;
		const see = (text) =>
			until(
				() =>
					evaluate(
						`document.querySelector('main')?.innerText.includes(${JSON.stringify(text)})`,
					),
				text,
			);
		const submit = (fields) =>
			until(
				() =>
					evaluate(`(() => {
						const form = document.querySelector('main form');
						const button = form?.querySelector('button[type="submit"]');
						const fields = Object.entries(${JSON.stringify(fields)});
						if (!button || button.disabled || fields.some(([name]) => !form.elements.namedItem(name))) return false;
						for (const [name, value] of fields) form.elements.namedItem(name).value = value;
						button.click();
						return true;
					})()`),
				"formulário pronto para envio",
			);
		const login = (username, password) => submit({ username, password });
		await go(url, "Painel administrativo");
		await login("admin", "admin");
		await see("Usuário ou senha incorretos.");
		await login("admin", setupToken);
		await see("Configure seu acesso ao painel");
		assert.equal(
			await evaluate("document.querySelector('main dl') === null"),
			true,
		);
		const { cookies } = await send("Network.getCookies", { urls: [url] });
		const temporary = cookies.find(({ name }) => name === "trilbit-admin");
		assert.ok(temporary?.httpOnly);
		const password = "senha-longa-exclusiva-de-teste";
		const credentials = {
			username: "gestor-local",
			password,
			confirmPassword: password,
		};
		assert.equal(
			await evaluate("document.querySelector('[name=setupToken]') === null"),
			true,
		);
		await submit({ ...credentials, confirmPassword: "confirmacao-invalida" });
		await see("Confira o usuário");
		const [pending] =
			await db.$queryRaw`SELECT count(*)::int AS count FROM "AdminCredential"`;
		assert.equal(pending.count, 0);
		await submit(credentials);
		await see("Métricas do trilbit");
		const [saved] =
			await db.$queryRaw`SELECT username, salt, "passwordHash" FROM "AdminCredential" WHERE id=1`;
		assert.equal(saved.username, credentials.username);
		assert.match(saved.salt, /^[a-f0-9]{32}$/);
		assert.match(saved.passwordHash, /^[a-f0-9]{128}$/);

		await send("Network.setCookie", {
			name: temporary.name,
			value: temporary.value,
			url,
			path: temporary.path,
			httpOnly: true,
		});
		await go(url, "Painel administrativo");
		await login("admin", "admin");
		await see("Usuário ou senha incorretos.");
		await login(credentials.username, password);
		await see("Métricas do trilbit");

		const beforeRotation = (
			await send("Network.getCookies", { urls: [url] })
		).cookies.find(({ name }) => name === "trilbit-admin");
		assert.ok(beforeRotation?.httpOnly);
		const changeUrl = `${url}?senha=alterar`;
		const newPassword = "nova-senha-exclusiva-de-teste";
		await go(changeUrl, "Alterar senha do painel");
		await submit({
			currentPassword: "senha-atual-incorreta",
			password: newPassword,
			confirmPassword: newPassword,
		});
		await see("Confira a senha atual");
		await submit({
			currentPassword: password,
			password: newPassword,
			confirmPassword: newPassword,
		});
		await see("Senha alterada.");
		const rotated = (
			await send("Network.getCookies", { urls: [url] })
		).cookies.find(({ name }) => name === "trilbit-admin");
		assert.ok(rotated?.httpOnly);
		assert.notEqual(rotated.value, beforeRotation.value);

		const staleSession = await fetch(url, {
			headers: {
				cookie: `${beforeRotation.name}=${beforeRotation.value}`,
			},
		});
		assert.match(await staleSession.text(), /<h1>Painel administrativo<\/h1>/);

		await evaluate(
			"document.querySelector('main header form').requestSubmit()",
		);
		await see("Painel administrativo");
		await login(credentials.username, password);
		await see("Usuário ou senha incorretos.");
		await go(url, "Painel administrativo");
		await until(
			() =>
				evaluate(
					"location.search === '' && document.readyState === 'complete'",
				),
			"novo formulário de login",
		);
		await login(credentials.username, newPassword);
		await see("Métricas do trilbit");
	} finally {
		await browser?.close();
		await db.$disconnect();
	}
});
