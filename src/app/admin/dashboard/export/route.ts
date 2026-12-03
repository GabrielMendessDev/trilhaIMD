import type { NextRequest } from "next/server";
import { type Screen, screens } from "~/domain/analytics";
import { adminSession, readAdminCredentials } from "~/server/admin-auth";
import { readAdminMetrics } from "~/server/admin-metrics";
import { readFeedbackExport } from "~/server/product-feedback";

type Cell = string | number | null;
type Metrics = Awaited<ReturnType<typeof readAdminMetrics>>;

const reports: Record<string, (data: Metrics) => Cell[][]> = {
	acessos: (data) => [
		["Dia (Brasília)", "Sessões"],
		...data.accessesByDay.map(({ label, count }) => [label, count]),
	],
	trafego: (data) => [
		["Métrica", "Faixa", "Total", "Saídas"],
		...data.peaks.map(({ kind, label, count }) => [
			kind === "hour" ? "Hora do dia" : "Dia da semana (1 = segunda)",
			label,
			count,
			null,
		]),
		...data.deviceGroups.map(({ kind, label, count }) => [
			kind === "device" ? "Dispositivo" : "Largura da tela",
			label,
			count,
			null,
		]),
		...data.daily
			.filter(({ kind }) => kind === "screen")
			.map(({ label, count }) => [
				"Visitas por tela",
				screens[label as Screen] ?? label,
				count,
				data.exits.find((row) => row.label === label)?.count ?? 0,
			]),
	],
	desempenho: (data) => [
		["Tipo", "Trilha", "Ponto", "Conteúdo", "Acertos", "Respostas"],
		...data.rankings.map((row) => [
			row.group === "activity" ? "Atividade" : "Ponto",
			row.trail,
			row.point,
			row.title,
			row.correct,
			row.samples,
		]),
	],
	tempos: (data) => [
		[
			"Trilha",
			"Ponto",
			"Atividade",
			"Questão",
			"Enunciado",
			"Tempo médio (ms)",
			"Respostas",
		],
		...data.timings.map((row) => [
			row.trail,
			row.point,
			row.activity,
			row.number,
			row.prompt,
			Math.round(row.averageMs),
			row.samples,
		]),
	],
	apoio: (data) => [
		["Métrica", "Faixa ou recurso", "Amostra", "Acertos"],
		...data.daily
			.filter(
				({ kind }) =>
					kind === "recall" || kind === "fatigue" || kind === "support",
			)
			.map(({ kind, label, count, total }) => [
				kind === "recall"
					? "Retenção"
					: kind === "fatigue"
						? "Tempo ativo"
						: "Apoio",
				label,
				count,
				kind === "support" ? null : total,
			]),
		...data.hints.map(({ label, count }) => ["Apoio", label, count, null]),
	],
};

function csvCell(cell: Cell) {
	if (cell === null) return "";
	if (typeof cell === "number") return String(cell);
	const text =
		/^\s*[=+@\-＝＋＠－]/u.test(cell) || /^[\t\r\n]/u.test(cell)
			? `'${cell}`
			: cell;
	return `"${text.replaceAll('"', '""')}"`;
}

export async function GET(request: NextRequest) {
	if ((await adminSession(await readAdminCredentials())) !== "admin") {
		return new Response(null, { status: 403 });
	}
	const dataset = request.nextUrl.searchParams.get("dados") ?? "";
	const report = Object.hasOwn(reports, dataset) ? reports[dataset] : undefined;
	if (dataset !== "feedbacks" && !report)
		return new Response(null, { status: 404 });
	try {
		const rows: Cell[][] | undefined =
			dataset === "feedbacks"
				? [
						["Data (UTC)", "Título", "Mensagem", "Nota"],
						...(await readFeedbackExport()).map((row) => [
							row.createdAt.toISOString(),
							row.title,
							row.message,
							row.rating,
						]),
					]
				: report?.(await readAdminMetrics());
		if (!rows) return new Response(null, { status: 404 });
		return new Response(
			`\uFEFF${rows.map((row) => row.map(csvCell).join(";")).join("\r\n")}\r\n`,
			{
				headers: {
					"Cache-Control": "private, no-store",
					"Content-Disposition": `attachment; filename="trilbit-${dataset}.csv"`,
					"Content-Type": "text/csv; charset=utf-8",
					"X-Content-Type-Options": "nosniff",
				},
			},
		);
	} catch {
		return new Response("Não foi possível exportar o relatório.", {
			status: 503,
		});
	}
}
