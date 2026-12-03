import type { Metadata } from "next";
import {
	adminSession,
	adminSetupAvailable,
	adminSetupRequiresToken,
	readAdminCredentials,
} from "~/server/admin-auth";
import { readAdminMetrics } from "~/server/admin-metrics";
import { pruneAnalytics } from "~/server/analytics";
import { readFeedbackRatings } from "~/server/product-feedback";
import { AdminPassword, AdminSetup } from "./admin-setup";
import { AdminShell } from "./admin-shell";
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

	await pruneAnalytics().catch(() =>
		console.error("Limpeza das métricas indisponível."),
	);
	const [metrics, feedback] = await Promise.allSettled([
		readAdminMetrics(),
		readFeedbackRatings(),
	]);
	const data = metrics.status === "fulfilled" ? metrics.value : null;

	return (
		<AdminShell
			canChangePassword={credentials.mode === "stored"}
			description={
				data
					? `${date(data.firstDay)} a ${date(data.today)} · Horário de Brasília`
					: undefined
			}
			title="Métricas do trilbit"
		>
			{senha === "alterada" && <p role="status">Senha alterada.</p>}
			{!data && (
				<p className={styles.error} role="alert">
					Não foi possível consultar os dados de uso.
				</p>
			)}
			<DashboardMetrics
				data={data}
				feedback={feedback.status === "fulfilled" ? feedback.value : null}
			/>
		</AdminShell>
	);
}
