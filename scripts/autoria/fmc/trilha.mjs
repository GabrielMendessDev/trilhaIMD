import { readFile } from "node:fs/promises";
import unit1 from "./unidade-1.mjs";
import unit2 from "./unidade-2.mjs";
import unit3 from "./unidade-3.mjs";

export const originalLessons = [...unit1, ...unit2, ...unit3];
export const units = [
	{ unidade: 1, inicio: 1, fim: 20, titulo: "Representar e justificar" },
	{ unidade: 2, inicio: 21, fim: 40, titulo: "Entender os números inteiros" },
	{ unidade: 3, inicio: 41, fim: 60, titulo: "Contar e reconhecer padrões" },
];

const reviewQuestions = [
	[0, 0, 7, 3, 5],
	[3, 6, 2],
	[0, 6, 5],
	[1, 2, 5],
	[0, 4, 6],
	[5, 0, 7],
	[4, 6, 2],
	[3, 7, 4, 5],
	[3, 6, 8],
	[7, 2, 9, 4],
	[1, 7, 9],
	[3, 2, 7],
	[6, 9, 8],
	[9, 7, 4],
	[0, 4, 9, 5],
	[7, 1, 6, 5],
	[6, 8, 4],
	[1, 2, 8],
];

const extensions = new Map([
	[
		6,
		"Em octal, os dígitos válidos vão de 0 a 7. Como 8 = 2³, cada dígito octal substitui um grupo de três bits. Exemplo: 001 111₂ vira 17₈, que vale quinze.",
	],
	[
		10,
		"O resultado de uma adição pode ultrapassar a faixa representável. Em oito bits com complemento de dois, 127 + 1 ultrapassa o máximo 127. Se descartarmos o transporte excedente, o padrão 10000000 significa −128, que não é a soma matemática.",
	],
	[
		11,
		"No binário32 (IEEE 754) há um bit de sinal, oito de expoente e 23 bits de fração. Num valor normal, o expoente real é o expoente guardado menos 127 e a parte significativa começa com 1. Sinal 0, expoente guardado 128 e fração 0 representam 1·2¹ = 2.",
	],
	[
		40,
		"Experimento de RSA didático com números pequenos: p = 5 e q = 11 dão n = 55 e φ(n) = 40. Escolha e = 3, coprimo com 40, e d = 27, pois 3·27 ≡ 1 módulo 40. A transformação da mensagem 7 dá 7³ mod 55 = 13. Reaplicar a potência com o expoente 27 devolve 7. É um modelo matemático de sala de aula, sem aplicação como proteção real.",
	],
	[
		50,
		"Quando se escolhe com repetição e sem ordem, conte as quantidades de cada categoria. Quatro escolhas entre três tipos correspondem a a+b+c=4, com inteiros não negativos. Quatro marcas e duas divisórias ocupam seis posições: escolher duas posições para as divisórias dá C(6,2)=15.",
	],
	[
		59,
		"Em aₙ=3aₙ₋₁−2aₙ₋₂, testar rⁿ leva à equação característica r²−3r+2=0. As raízes 1 e 2 sugerem aₙ=A+B·2ⁿ. De a₀=1 e a₁=3 vêm A+B=1 e A+2B=3, então B=2 e A=−1. Substitua nas bases e na recorrência para conferir.",
	],
]);
const connectivesReview = [
	"Um laboratório pede crachá e inscrição. Rui tem inscrição, mas esqueceu o crachá. Ele atende ao requisito?",
	"Não, falta o crachá.",
	"Sim, porque a inscrição é suficiente.",
	"Sim, porque cada condição é opcional.",
	"A conjunção exige as duas condições. Apenas a inscrição está confirmada.",
];

function split(line, size, context) {
	const fields = line.split(" | ").map((field) => field.trim());
	if (fields.length !== size || fields.some((field) => !field))
		throw new Error(`Roteiro FMC incompleto em ${context}: ${line}`);
	return fields;
}

export async function readFmcLessons() {
	const authored = await Promise.all(
		units.map(async ({ unidade }) => {
			const text = await readFile(
				new URL(`roteiro-unidade-${unidade}.txt`, import.meta.url),
				"utf8",
			);
			const blocks = text.trim().split(/\r?\n\s*\r?\n/);
			if (blocks.length !== 20)
				throw new Error(`Unidade ${unidade} precisa de 20 roteiros.`);
			return blocks;
		}),
	);
	const used = new Map();
	const lessons = authored.flat().map((block, index) => {
		const n = index + 1;
		const lines = block.split(/\r?\n/);
		if (lines.length !== 4)
			throw new Error(`Roteiro incompleto no ponto ${n}.`);
		const [parent, title, rule, formula, trap] = split(lines[0], 5, n);
		const original = originalLessons[Number(parent) - 1];
		const uses = used.get(parent) ?? 0;
		used.set(parent, uses + 1);
		const review =
			n === 2
				? connectivesReview
				: original?.quiz[reviewQuestions[Number(parent) - 1]?.[uses]];
		if (!review) throw new Error(`Revisão de origem ausente no ponto ${n}.`);
		const cases = lines.slice(1).map((line) => split(line, 5, n));
		for (const [prompt, answer, wrong1, wrong2] of cases)
			if (new Set([answer, wrong1, wrong2]).size !== 3)
				throw new Error(`Alternativas repetidas no ponto ${n}: ${prompt}`);
		return {
			n,
			title,
			rule,
			formula,
			trap,
			source: original.source,
			cases,
			review,
			extension: extensions.get(n),
		};
	});
	for (const lesson of lessons) {
		const formulas = [
			...new Set(
				lessons
					.filter((candidate) => candidate.source === lesson.source)
					.map(({ formula }) => formula),
			),
		].filter((formula) => formula !== lesson.formula);
		const first = formulas[lesson.n % formulas.length];
		const second = formulas[(lesson.n + 1) % formulas.length];
		const explanations = lesson.cases.map((item) => item[4]);
		lesson.quiz = [
			lesson.cases[0],
			lesson.cases[1],
			lesson.cases[2],
			...lesson.cases.map(([prompt, answer, , , reason], index) => [
				`O caso dizia: ${prompt} A resposta é “${answer}”. Qual justificativa usa os dados desse caso?`,
				reason,
				...explanations.filter((_, i) => i !== index),
				reason,
			]),
			[
				`Qual ferramenta resume a regra de “${lesson.title}”?`,
				lesson.formula,
				first,
				second,
				lesson.rule,
			],
			[
				"Qual orientação vale ao resolver os casos deste ponto?",
				lesson.rule,
				lesson.trap,
				"Escolher um resultado pelo tamanho e parar antes de conferir a condição.",
				`A condição da regra é o que decide. Evite este atalho: ${lesson.trap}`,
			],
			[
				"Qual atalho faria você perder uma condição importante neste ponto?",
				lesson.trap,
				"Explicar a decisão com os dados do enunciado.",
				"Testar se a resposta satisfaz o requisito original.",
				`Compare o atalho com a regra: ${lesson.rule}`,
			],
			lesson.review,
		];
	}
	return lessons;
}
