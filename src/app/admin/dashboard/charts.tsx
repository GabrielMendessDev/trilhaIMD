import type { CountMetric } from "~/server/admin-metrics";
import { format } from "./metrics-table";
import styles from "./styles.module.css";

export const shortDate = (day: string) =>
	day.slice(5).split("-").reverse().join("/");

export function AccessChart({ rows }: { rows: CountMetric[] }) {
	const maximum = Math.max(0, ...rows.map((row) => row.count));
	if (!maximum)
		return <p className={styles.empty}>Nenhum acesso registrado no período.</p>;
	const step = Math.ceil(maximum / 4);
	const ceiling = step * 4;
	return (
		<figure
			aria-label={`Acessos diários nos últimos 30 dias. Pico de ${format.format(maximum)} sessões.`}
			className={styles.timeline}
		>
			<div aria-hidden="true" className={styles.axis}>
				{[4, 3, 2, 1, 0].map((tick) => (
					<span key={tick}>{format.format(tick * step)}</span>
				))}
			</div>
			<div aria-hidden="true" className={styles.columns}>
				{rows.map(({ label, count }) => (
					<div
						className={styles.column}
						key={label}
						title={`${shortDate(label)} · ${format.format(count)} acessos`}
					>
						<span style={{ height: `${(count / ceiling) * 100}%` }} />
					</div>
				))}
			</div>
			<div aria-hidden="true" className={styles.dates}>
				{rows
					.filter((_, index) => [0, 7, 14, 21, 29].includes(index))
					.map(({ label }) => (
						<span key={label}>{shortDate(label)}</span>
					))}
			</div>
		</figure>
	);
}

export function BarChart({
	label,
	rows,
	ceiling = Math.max(1, ...rows.map((row) => row.count)),
	valueLabel = (value: number) => format.format(value),
}: {
	label: string;
	rows: CountMetric[];
	ceiling?: number;
	valueLabel?: (value: number) => string;
}) {
	if (!rows.length)
		return <p className={styles.empty}>Ainda não há amostra suficiente.</p>;
	return (
		<ul aria-label={label} className={styles.bars}>
			{rows.map(({ label, count }) => (
				<li key={label}>
					<span>{label}</span>
					<span aria-hidden="true" className={styles.track}>
						<span style={{ width: `${(count / ceiling) * 100}%` }} />
					</span>
					<strong>{valueLabel(count)}</strong>
				</li>
			))}
		</ul>
	);
}

export const starRows = (counts: number[]) =>
	counts
		.map((count, rating) => ({
			label: `${rating} ${rating === 1 ? "estrela" : "estrelas"}`,
			count,
		}))
		.slice(1) // ratings go from 1 to 5; index 0 is always empty
		.reverse();
