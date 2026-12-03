import Link from "next/link";
import type { readFeedbackRatings } from "~/server/product-feedback";
import { dashboardPath } from "./admin-shell";
import { AccessChart, BarChart, starRows } from "./charts";
import {
	DataSection,
	duration,
	format,
	type Metrics,
	percentage,
	trailAccuracy,
} from "./metrics-table";
import styles from "./styles.module.css";

export function DashboardMetrics({
	data,
	feedback,
}: {
	data: Metrics | null;
	feedback: Awaited<ReturnType<typeof readFeedbackRatings>> | null;
}) {
	return (
		<>
			<dl className={styles.summary}>
				<div>
					<dt>Acessos</dt>
					<dd>{data ? format.format(data.summary?.accesses ?? 0) : "—"}</dd>
					<small>Sessões iniciadas em 30 dias</small>
				</div>
				<div>
					<dt>Duração média da sessão</dt>
					<dd>
						{data?.summary?.durationMs != null &&
						data.summary.sessionsMeasured >= 5
							? duration(data.summary.durationMs)
							: "—"}
					</dd>
					<small>Tempo ativo estimado</small>
				</div>
				<div>
					<dt>Maior ofensiva</dt>
					<dd>
						{data?.streak == null
							? "—"
							: `${format.format(data.streak)} ${data.streak === 1 ? "dia" : "dias"}`}
					</dd>
					<small>Recorde histórico</small>
				</div>
				<div>
					<dt>Feedbacks recebidos</dt>
					<dd>{feedback ? format.format(feedback.total) : "—"}</dd>
					<small>
						{feedback?.average != null
							? `Média de ${feedback.average.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} / 5`
							: "Desde o início da coleta"}
					</small>
				</div>
			</dl>
			<div className={styles.overview}>
				<DataSection
					detail="Sessões iniciadas por dia nos últimos 30 dias."
					id="atividade"
					title="Evolução dos acessos"
				>
					{data ? (
						<AccessChart rows={data.accessesByDay} />
					) : (
						<p role="alert">Métricas de acesso indisponíveis.</p>
					)}
					<Link
						className={`ui-link ${styles.reportLink}`}
						href={`${dashboardPath}/acessos`}
					>
						Ver dados de acesso
					</Link>
				</DataSection>
				<DataSection id="avaliacoes" title="Avaliações recebidas">
					{feedback?.total ? (
						<BarChart
							label="Quantidade de feedbacks por nota"
							rows={starRows(feedback.counts)}
						/>
					) : (
						<p className={styles.empty}>
							{feedback
								? "Ainda não chegou nenhum feedback."
								: "Avaliações indisponíveis."}
						</p>
					)}
					<Link
						className={`ui-link ${styles.reportLink}`}
						href={`${dashboardPath}/feedbacks`}
					>
						Ler feedbacks
					</Link>
				</DataSection>
			</div>
			{data && (
				<DataSection
					detail="Primeiras tentativas nas atividades com amostra suficiente."
					id="desempenho"
					title="Acertos por trilha"
				>
					<BarChart
						ceiling={1}
						label="Taxa de acerto por trilha"
						rows={trailAccuracy(data)}
						valueLabel={(value) => percentage.format(value)}
					/>
					<Link
						className={`ui-link ${styles.reportLink}`}
						href={`${dashboardPath}/aprendizagem`}
					>
						Ver dados de aprendizagem
					</Link>
				</DataSection>
			)}
		</>
	);
}
