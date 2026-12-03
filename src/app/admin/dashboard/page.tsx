import type { Metadata } from "next";
import Link from "next/link";
import { ActionButton } from "~/app/_components/action-button";
import {
	adminSession,
	adminSetupAvailable,
	adminSetupRequiresToken,
	readAdminCredentials,
} from "~/server/admin-auth";
import { readAdminMetrics } from "~/server/admin-metrics";
import { pruneAnalytics } from "~/server/analytics";
import { leaveAdmin } from "./actions";
import { AdminPassword, AdminSetup } from "./admin-setup";
import { AdminSignIn } from "./admin-sign-in";
import { DashboardMetrics } from "./metrics-sections";
import styles from "./styles.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
	title: "Painel administrativo",
	robots: { index: false, follow: false },
};

const date = (day: string) => day.split("-").reverse().join("/");

export default async function AdminDashboard({
	searchParams,
}: {
	searchParams: Promise<{ erro?: string; senha?: string }>;
}) {
	const credentials = await readAdminCredentials();
	const session = await adminSession(credentials);
	const { erro, senha } = await searchParams;
	if (session !== "admin") {
		if (session === "setup") return <AdminSetup invalid={erro === "setup"} />;
		return (
			<AdminSignIn
				available={
					credentials.mode !== "unavailable" &&
					(credentials.mode !== "setup" || adminSetupAvailable())
				}
				firstAccess={credentials.mode === "setup"}
				invalid={erro === "1"}
				requiresSetupToken={
					credentials.mode === "setup" && adminSetupRequiresToken()
				}
				weakEnvironmentPassword={
					credentials.mode === "setup" && credentials.weakEnvironmentPassword
				}
			/>
		);
	}
	if (credentials.mode === "stored" && senha === "alterar")
		return <AdminPassword invalid={erro === "senha"} />;

	const data = await readAdminMetrics().catch((error: unknown) => {
		console.error(
			"Painel de métricas indisponível.",
			error instanceof Error ? error.message : "",
		);
		return null;
	});
	await pruneAnalytics().catch(() =>
		console.error("Limpeza das métricas indisponível."),
	);

	return (
		<main className={styles.dashboard}>
			<header className={styles.header}>
				<div>
					<h1>Métricas do trilbit</h1>
					{data && (
						<p>
							{date(data.firstDay)} a {date(data.today)} · Horário de Brasília
						</p>
					)}
				</div>
				<div className={styles.header}>
					{credentials.mode === "stored" && (
						<Link className="ui-link" href="/admin/dashboard?senha=alterar">
							Alterar senha
						</Link>
					)}
					<form action={leaveAdmin}>
						<ActionButton
							busyLabel="Saindo…"
							className="ui-button"
							data-variant="secondary"
							type="submit"
						>
							Sair do painel
						</ActionButton>
					</form>
				</div>
			</header>
			{senha === "alterada" && <p role="status">Senha alterada.</p>}
			{!data ? (
				<p className={styles.error} role="alert">
					Não foi possível consultar as métricas. Confira a conexão com o banco
					e a migração do painel.
				</p>
			) : (
				<DashboardMetrics data={data} />
			)}
		</main>
	);
}
