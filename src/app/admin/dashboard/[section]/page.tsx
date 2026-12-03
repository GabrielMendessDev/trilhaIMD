import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { adminSession, readAdminCredentials } from "~/server/admin-auth";
import { readAdminMetrics } from "~/server/admin-metrics";
import {
	feedbackPageSize,
	readFeedbackPage,
	readFeedbackRatings,
} from "~/server/product-feedback";
import {
	AdminShell,
	type Detail,
	dashboardPath,
	details,
} from "../admin-shell";
import { AccessChart, BarChart, starRows } from "../charts";
import { LearningMetrics } from "../learning-metrics";
import {
	DataSection,
	format,
	percentage,
	Table,
	trailAccuracy,
} from "../metrics-table";
import { RetentionMetrics } from "../retention-metrics";
import styles from "../styles.module.css";
import { TrafficMetrics } from "../traffic-metrics";

export const metadata = {
	title: "Relatórios do trilbit",
	robots: { index: false, follow: false },
};

const dateTime = new Intl.DateTimeFormat("pt-BR", {
	dateStyle: "short",
	timeStyle: "short",
	timeZone: "America/Sao_Paulo",
});

function Export({ dataset, label }: { dataset: string; label: string }) {
	return (
		<a
			className="ui-button"
			data-variant="secondary"
			href={`${dashboardPath}/export?dados=${dataset}`}
		>
			{label}
		</a>
	);
}

async function FeedbackReport({
	requestedPage,
}: {
	requestedPage: string | undefined;
}) {
	const ratings = await readFeedbackRatings().catch(() => null);
	if (!ratings) return <ReportError />;
	const pages = Math.max(1, Math.ceil(ratings.total / feedbackPageSize));
	const page = /^\d+$/.test(requestedPage ?? "")
		? Math.max(1, Math.min(pages, Number(requestedPage)))
		: 1;
	const entries = await readFeedbackPage(page).catch(() => null);
	if (!entries) return <ReportError />;
	return (
		<>
			<DataSection
				detail={`${format.format(ratings.total)} no total · ${ratings.average == null ? "sem avaliações" : `média ${ratings.average.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} / 5`}`}
				id="notas"
				title="Distribuição das avaliações"
			>
				{ratings.total > 0 && (
					<BarChart
						label="Quantidade de feedbacks por nota"
						rows={starRows(ratings.counts)}
					/>
				)}
			</DataSection>
			<DataSection id="mensagens" title="Feedbacks recebidos">
				{entries.length ? (
					<>
						<div className={styles.exports}>
							<Export dataset="feedbacks" label="Baixar feedbacks (CSV)" />
						</div>
						<Table
							labels={["Título", "Mensagem", "Nota", "Enviado em"]}
							name="Feedbacks recebidos"
							rows={entries.map(({ id, title, message, rating, createdAt }) => [
								<span key={id}>{title}</span>,
								<p className={styles.messageText} key="message">
									{message}
								</p>,
								<span className={styles.nowrap} key="rating">
									{rating} / 5
								</span>,
								<time
									className={styles.nowrap}
									dateTime={createdAt.toISOString()}
									key="createdAt"
								>
									{dateTime.format(createdAt)}
								</time>,
							])}
						/>
						{pages > 1 && (
							<nav
								aria-label="Páginas de feedback"
								className={styles.pagination}
							>
								{page > 1 && (
									<Link
										className="ui-link"
										href={`?pagina=${page - 1}#mensagens`}
									>
										Anterior
									</Link>
								)}
								<span>
									Página {page} de {pages}
								</span>
								{page < pages && (
									<Link
										className="ui-link"
										href={`?pagina=${page + 1}#mensagens`}
									>
										Próxima
									</Link>
								)}
							</nav>
						)}
					</>
				) : (
					<p className={styles.empty}>Ainda não chegou nenhum feedback.</p>
				)}
			</DataSection>
		</>
	);
}

function ReportError() {
	return (
		<p className={styles.error} role="alert">
			Não foi possível consultar este relatório. Tente novamente.
		</p>
	);
}

async function MetricsReport({
	section,
}: {
	section: "acessos" | "aprendizagem";
}) {
	const data = await readAdminMetrics().catch(() => null);
	if (!data) return <ReportError />;
	if (section === "acessos") {
		return (
			<>
				<div className={styles.exports}>
					<Export dataset="acessos" label="Baixar acessos (CSV)" />
					<Export
						dataset="trafego"
						label="Baixar tráfego e dispositivos (CSV)"
					/>
				</div>
				<DataSection id="historico" title="Acessos por dia">
					<AccessChart rows={data.accessesByDay} />
					<details className={styles.disclosure}>
						<summary>Ver dados diários</summary>
						<Table
							labels={["Data", "Sessões"]}
							name="Acessos por dia"
							rows={data.accessesByDay.map(({ label, count }) => [
								label.split("-").reverse().join("/"),
								format.format(count),
							])}
						/>
					</details>
				</DataSection>
				<TrafficMetrics data={data} />
			</>
		);
	}

	return (
		<>
			<div className={styles.exports}>
				<Export dataset="desempenho" label="Baixar desempenho (CSV)" />
				<Export dataset="tempos" label="Baixar tempos por questão (CSV)" />
				<Export dataset="apoio" label="Baixar retenção e apoio (CSV)" />
			</div>
			<DataSection
				detail="Proporção de acertos nas primeiras tentativas das atividades com amostra suficiente."
				id="acertos"
				title="Acertos por trilha"
			>
				<BarChart
					ceiling={1}
					label="Taxa de acerto por trilha"
					rows={trailAccuracy(data)}
					valueLabel={(value) => percentage.format(value)}
				/>
			</DataSection>
			<LearningMetrics data={data} />
			<RetentionMetrics data={data} />
		</>
	);
}

export default async function ReportPage({
	params,
	searchParams,
}: {
	params: Promise<{ section: string }>;
	searchParams: Promise<{ pagina?: string }>;
}) {
	const credentials = await readAdminCredentials();
	if ((await adminSession(credentials)) !== "admin") redirect(dashboardPath);
	const { section } = await params;
	if (!Object.hasOwn(details, section)) notFound();
	const active = section as Detail;
	const { pagina } = await searchParams;
	return (
		<AdminShell
			active={active}
			canChangePassword={credentials.mode === "stored"}
			description={
				active === "feedbacks"
					? "Mensagens e avaliações enviadas pelo app."
					: "Últimos 30 dias · Horário de Brasília"
			}
			title={details[active].label}
		>
			{active === "feedbacks" ? (
				<FeedbackReport requestedPage={pagina} />
			) : (
				<MetricsReport section={active} />
			)}
		</AdminShell>
	);
}
