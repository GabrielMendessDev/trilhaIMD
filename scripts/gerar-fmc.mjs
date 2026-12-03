import { mkdir, readFile, writeFile } from "node:fs/promises";
import {
	originalLessons,
	readFmcLessons,
	units,
} from "./autoria/fmc/trilha.mjs";
import { studyPage } from "./autoria/leitor.mjs";
import { pointSchema } from "./esquema-conteudo.mjs";

const directory = new URL("../conteudos/fmc/", import.meta.url);
const publicDirectory = new URL("../public/materiais/fmc/", import.meta.url);
const lessons = await readFmcLessons();
const pointName = (n) => String(n).padStart(2, "0");
const paragraph = (id, texto) => ({ id, tipo: "texto", texto });
const json = (data, indentation = 2) =>
	`${JSON.stringify(data, null, indentation)}\n`;

function makePoint(lesson) {
	const { n, title, rule, formula, trap, cases, source, extension } = lesson;
	const [everyday, computing] = cases;
	const reading = (titulo, values, categoria = "explicacao", resource) => ({
		modo: "conteudo",
		conteudo: {
			titulo,
			categoria,
			blocos: [
				...values.map((texto, i) => paragraph(`texto-${i + 1}`, texto)),
				...(resource ? [resource] : []),
			],
		},
	});
	const quiz = (index) => {
		const [enunciado, correct, wrong1, wrong2, explicacao] = lesson.quiz[index];
		const [scenario, , , , reasoning] = cases[(index + 1) % 3];
		const options = [correct, wrong1, wrong2];
		if (new Set(options).size !== 3)
			throw new Error(`Alternativas repetidas no ponto ${n}: ${enunciado}`);
		const alternativas = options.map((_, i) => ({
			id: ["a", "b", "c"][i],
			texto: options[(i + n + index) % options.length],
		}));
		return {
			modo: "questao",
			questao: {
				tipo: "multipla-escolha",
				enunciado,
				alternativas,
				gabarito: alternativas.find(({ texto }) => texto === correct).id,
				assunto: title,
				orientacao:
					index < 3
						? "Separe os dados da decisão que o enunciado pede. Verifique se cada alternativa respeita a condição."
						: "Volte à condição da regra e confira qual argumento se encaixa nos dados do caso.",
				explicacao,
				exemplo: `${scenario} ${reasoning}`,
				essencial: index === 9,
			},
		};
	};
	const walkthrough = {
		modo: "questao",
		questao: {
			tipo: "passo-a-passo",
			enunciado: `Exemplo guiado · ${title}`,
			assunto: title,
			passos: [
				["Leia a situação", everyday[0]],
				["Escolha a ferramenta", rule],
				["Conclua e confira", `${everyday[1]} — ${everyday[4]}`],
			].map(([titulo, texto], i) => ({
				id: `passo-${i + 1}`,
				titulo,
				blocos: [paragraph(`exemplo-${i + 1}`, texto)],
			})),
		},
	};
	const screens = [
		reading(title, [
			everyday[0],
			"Antes de calcular, diga com suas palavras o que é preciso descobrir.",
		]),
		reading("Dar nome à ideia", [rule], "explicacao", {
			id: "formula-central",
			tipo: "formula",
			leitura: rule,
			termos: [{ forma: "texto", valor: formula }],
		}),
		quiz(0),
		reading("A mesma ideia em dois cenários", [], "diagrama", {
			id: "roteiro",
			tipo: "diagrama",
			legenda: "Compare o que o problema pede nos dois contextos.",
			dados: {
				modelo: "quadro",
				linhas: [
					{
						simbolo: "No dia a dia",
						leitura: everyday[0],
						exemplo: "Recupere a condição usada neste caso.",
					},
					{
						simbolo: "Em TI",
						leitura: computing[0],
						exemplo: "Identifique onde a mesma condição aparece.",
					},
				],
			},
		}),
		quiz(1),
		walkthrough,
		quiz(2),
		quiz(3),
		reading("Investigue o erro", [
			`Atalho que dá errado: ${trap}`,
			`Condição para recomeçar: ${rule}`,
		]),
		quiz(8),
		quiz(4),
		reading("Do problema à decisão em TI", [
			computing[0],
			`Conferência: ${computing[4]}`,
			"Altere um dado do cenário. Antes de recalcular, explique como você espera que a decisão mude.",
		]),
		quiz(5),
		quiz(6),
		reading(
			"Mapa de bolso",
			[
				rule,
				`Um caso para relembrar: ${cases[2][4]}`,
				...(extension ? [extension] : []),
				`Referência: ${source}. Texto e exercícios da trilha são autorais.`,
			],
			"material",
			paragraph(
				"roteiro-fmc-v2",
				"Tente explicar a regra sem olhar e depois confira um dos casos com os dados originais.",
			),
		),
		quiz(7),
		quiz(9),
	];
	return pointSchema.parse({
		versao: 1,
		trilha: "fmc",
		ponto: n,
		atividades: [
			{
				id: `fmc-v2-passo-${pointName(n)}`,
				titulo: title,
				questoes: screens.map((entry, i) => ({
					...entry,
					numero: i + 1,
					ordem: i + 1,
				})),
			},
		],
	});
}

const points = lessons.map(makePoint);
const manifest = {
	versao: 2,
	data: "2026-12-03",
	trilha: "fmc",
	fonte:
		"Rosen, Matemática Discreta e Suas Aplicações, 6ª edição; recorte descrito em FONTES.md",
	unidades: units,
	passos: points.map((point) => {
		const [activity] = point.atividades;
		return {
			ponto: point.ponto,
			titulo: activity.titulo,
			arquivo: `${pointName(point.ponto)}.json`,
			telas: activity.questoes.length,
			questoes: activity.questoes.filter(({ questao }) => questao?.gabarito)
				.length,
			exemplos: activity.questoes.filter(
				({ questao }) => questao?.tipo === "passo-a-passo",
			).length,
		};
	}),
	totais: { passos: points.length, telas: 0, questoes: 0, exemplos: 0 },
};
for (const point of manifest.passos) {
	manifest.totais.telas += point.telas;
	manifest.totais.questoes += point.questoes;
	manifest.totais.exemplos += point.exemplos;
}

function markdownPoint(point) {
	const [activity] = point.atividades;
	const screens = activity.questoes.map(({ numero, conteudo, questao }) => {
		if (conteudo) {
			const blocks = conteudo.blocos.map((block) => {
				if (block.tipo === "formula") return `**${block.termos[0].valor}**`;
				if (block.tipo === "diagrama")
					return block.dados.linhas
						.map((row) => `**${row.simbolo}.** ${row.leitura} ${row.exemplo}`)
						.join("\n\n");
				return block.texto;
			});
			return `### Tela ${numero} · ${conteudo.titulo}\n\n${blocks.join("\n\n")}`;
		}
		if (questao.tipo === "passo-a-passo")
			return `### Tela ${numero} · Exemplo guiado\n\n${questao.passos
				.map(
					(step, i) =>
						`**${i + 1}. ${step.titulo}**\n\n${step.blocos[0].texto}`,
				)
				.join("\n\n")}`;
		const answer = questao.alternativas.find(
			({ id }) => id === questao.gabarito,
		);
		return `### Tela ${numero} · Pratique\n\n${questao.enunciado}\n\n${questao.alternativas
			.map(({ id, texto }) => `${id}) ${texto}`)
			.join(
				"\n\n",
			)}\n\n<details>\n<summary>Resposta comentada</summary>\n\n**${answer.id}) ${answer.texto}**\n\n${questao.explicacao}\n\n</details>`;
	});
	return `## Ponto ${point.ponto} · ${activity.titulo}\n\n${screens.join("\n\n")}`;
}

const checks = points.map(({ atividades: [activity] }) => {
	const q = activity.questoes.find(({ questao }) => questao?.gabarito).questao;
	return {
		prompt: q.enunciado,
		alternatives: q.alternativas,
		answer: q.gabarito,
	};
});
const oldChecks = originalLessons.map(
	({ quiz: [[prompt, correct, wrong1, wrong2]] }) => ({
		prompt,
		alternatives: [correct, wrong1, wrong2].map((texto, i) => ({
			id: ["a", "b", "c"][i],
			texto,
		})),
		answer: "a",
	}),
);

await mkdir(directory, { recursive: true });
await mkdir(publicDirectory, { recursive: true });
await Promise.all(
	points.map((point) =>
		writeFile(
			new URL(`${pointName(point.ponto)}.json`, directory),
			json(point),
		),
	),
);
const intro =
	"# FMC 1 · Representar, demonstrar e contar\n\nTrês unidades com 20 pontos cada. Em cada ponto, passe da situação cotidiana para a aplicação em TI, resolva um exemplo e tente as questões antes de abrir as respostas.\n\n";
const outline = units
	.map(
		({ unidade, titulo, inicio, fim }) =>
			`- Unidade ${unidade} · ${titulo} (pontos ${inicio}–${fim})`,
	)
	.join("\n");
const sora = (
	await readFile(new URL("../public/fonts/sora.woff2", import.meta.url))
).toString("base64");
await Promise.all([
	writeFile(new URL("manifesto.json", directory), json(manifest)),
	writeFile(
		new URL("APOSTILA.md", directory),
		`${intro}${outline}\n\n${points.map(markdownPoint).join("\n\n---\n\n")}\n`,
	),
	writeFile(
		new URL("../src/server/fmc-material-checks.json", import.meta.url),
		json(checks, "\t"),
	),
	writeFile(
		new URL("../src/server/fmc-material-checks-v1.json", import.meta.url),
		json(oldChecks, "\t"),
	),
	writeFile(
		new URL("leitor.html", publicDirectory),
		studyPage(points, sora, {
			title: "Fundamentos de Matemática para Computação · FMC 1",
			slug: "fmc",
			storageKey: "fmc-v2-posicao",
			trailHref: "/aprender?modulo=fmc",
			intro:
				"Três unidades, 60 pontos, 1.020 telas e 600 questões comentadas. Explore o mesmo princípio no dia a dia e em TI.",
			units: units.map(({ titulo }) => titulo),
			notice:
				"Roteiro autoral do Trilbit, baseado no recorte do Rosen descrito em FONTES.md. Esta divisão em unidades é uma proposta de estudo.",
		}),
	),
]);
console.log(
	`Gerados ${manifest.totais.passos} pontos, ${manifest.totais.telas} telas, ${manifest.totais.questoes} questões e ${manifest.totais.exemplos} exemplos de FMC 1.`,
);
