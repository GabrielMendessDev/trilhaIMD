import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { pointSchema } from "./esquema-conteudo.mjs";

const directory = new URL("../conteudos/fmc/", import.meta.url);
const manifest = JSON.parse(
	await readFile(new URL("manifesto.json", directory), "utf8"),
);
const importRequested = process.argv.slice(2).join(" ") === "--importar";
if (process.argv.length > 2 && !importRequested)
	throw new Error(
		"Use sem argumentos para validar, ou --importar para publicar.",
	);
if (
	manifest.versao !== 2 ||
	manifest.passos.length !== 60 ||
	manifest.unidades.length !== 3
)
	throw new Error(
		"O manifesto de FMC 1 deve conter três unidades e 60 pontos.",
	);
const files = await Promise.all(
	manifest.passos.map(async (_, i) =>
		pointSchema.parse(
			JSON.parse(
				await readFile(
					new URL(`${String(i + 1).padStart(2, "0")}.json`, directory),
					"utf8",
				),
			),
		),
	),
);
for (const [i, f] of files.entries()) {
	const [activity] = f.atividades;
	if (
		f.trilha !== "fmc" ||
		f.ponto !== i + 1 ||
		manifest.passos[i].ponto !== f.ponto ||
		f.atividades.length !== 1 ||
		activity.id !== `fmc-v2-passo-${String(f.ponto).padStart(2, "0")}` ||
		activity.questoes.length !== manifest.passos[i].telas ||
		activity.questoes.length < 10
	)
		throw new Error("Sequência de passos inválida.");
}
console.log(`Validados ${files.length} pontos antes de qualquer gravação.`);

const modes = { conteudo: "CONTENT", questao: "QUESTION", mista: "MIXED" };
const types = {
	"multipla-escolha": "MULTIPLE_CHOICE",
	associacao: "ASSOCIATION",
	ligacao: "PAIR_LINKS",
	"passo-a-passo": "WALKTHROUGH",
};
const dataOf = (entry) => {
	const { tipo, enunciado, recurso, gabarito, ...payload } =
		entry.questao ?? {};
	return {
		number: entry.numero,
		position: entry.ordem ?? null,
		mode: modes[entry.modo],
		type: tipo ? types[tipo] : null,
		prompt: enunciado ?? null,
		media: recurso ?? null,
		payload: tipo ? payload : null,
		answer: gabarito ?? null,
		content: entry.conteudo ?? null,
	};
};
const canonical = (value) =>
	JSON.stringify(value, (_, v) =>
		v && typeof v === "object" && !Array.isArray(v)
			? Object.fromEntries(
					Object.entries(v).sort(([a], [b]) => a.localeCompare(b)),
				)
			: v,
	);

if (importRequested) {
	try {
		process.loadEnvFile();
	} catch (e) {
		if (e.code !== "ENOENT") throw e;
	}
	const { PrismaClient } = await import("../generated/prisma/index.js");
	const db = new PrismaClient();
	try {
		await db.$transaction(
			async (tx) => {
				await tx.$executeRaw`SELECT pg_advisory_xact_lock(1001,18)`;
				const catalog =
					await tx.$queryRaw`SELECT p.number,a.id,a.slug,a.title FROM "TrailPoint" p JOIN "LearningActivity" a ON a."pointId"=p.id WHERE p."trailSlug"='fmc' ORDER BY p.number,a.id`;
				const entries =
					await tx.$queryRaw`SELECT p.number AS point,a.slug,e.* FROM "TrailPoint" p JOIN "LearningActivity" a ON a."pointId"=p.id JOIN "LearningEntry" e ON e."activityId"=a.id WHERE p."trailSlug"='fmc' ORDER BY p.number,a.id,e.number`;
				const content =
					await tx.$queryRaw`SELECT p.number,c.* FROM "TrailPoint" p JOIN "TrailPointContent" c ON c."pointId"=p.id WHERE p."trailSlug"='fmc' ORDER BY p.number`;
				const oldKeys = new Map(
					catalog.map((a) => [`${a.number}:${a.slug}`, a]),
				);
				const same =
					catalog.length === files.length &&
					content.length === 0 &&
					files.every((f) =>
						f.atividades.every((a) => {
							if (oldKeys.get(`${f.ponto}:${a.id}`)?.title !== a.titulo)
								return false;
							const existing = entries
								.filter((e) => e.point === f.ponto && e.slug === a.id)
								.map(({ activityId, point, slug, ...entry }) => entry);
							return canonical(existing) === canonical(a.questoes.map(dataOf));
						}),
					);
				if (same) {
					console.log(
						"Catálogo já contém esta versão; nenhuma gravação necessária.",
					);
					return;
				}
				const [usage] =
					await tx.$queryRaw`SELECT (SELECT count(*) FROM "LearningPointProgress" l JOIN "TrailPoint" p ON p.id=l."pointId" WHERE p."trailSlug"='fmc')::int AS progress,(SELECT count(*) FROM "MaterialReading" m JOIN "TrailPoint" p ON p.id=m."pointId" WHERE p."trailSlug"='fmc')::int AS readings,(SELECT count(*) FROM "RpgQuestionState" q JOIN "TrailPoint" p ON p.id=q."pointId" WHERE p."trailSlug"='fmc')::int AS supports`;
				const backupDirectory = new URL("backups/", directory);
				await mkdir(backupDirectory, { recursive: true });
				const backup = new URL(
					`catalogo-${new Date().toISOString().replace(/[:.]/g, "-")}.json`,
					backupDirectory,
				);
				await writeFile(
					backup,
					JSON.stringify({ catalog, entries, content }, null, 2) + "\n",
				);
				console.log(`Backup do catálogo anterior: ${fileURLToPath(backup)}`);
				if (usage.progress || usage.readings || usage.supports) {
					if (catalog.some(({ slug }) => slug.startsWith("fmc-v2-")))
						throw new Error(
							"Esta versão de FMC 1 já tem progresso. Uma reestruturação precisa de uma nova versão do catálogo.",
						);
					const version = catalog.some(({ slug }) => slug.startsWith("fmc-v1-"))
						? 1
						: 0;
					const archiveSlug =
						version === 1 ? "fmc-v1-20261203" : "fmc-v0-20261124";
					const priorArchive =
						await tx.$queryRaw`SELECT slug FROM "LearningTrail" WHERE slug=${archiveSlug}`;
					if (priorArchive.length)
						throw new Error(
							"Já existe um arquivo da distribuição anterior. Uma nova alteração com progresso exige outra versão de arquivo.",
						);
					await tx.$executeRaw`INSERT INTO "LearningTrail" (slug,name,archived) VALUES (${archiveSlug},'Fundamentos Matemáticos da Computação I · versão anterior',true)`;
					await tx.$executeRaw`UPDATE "TrailPoint" SET "trailSlug"=${archiveSlug} WHERE "trailSlug"='fmc'`;
					console.log(
						`Versão anterior arquivada com ${usage.progress} registros de progresso. IDs, tentativas, conclusões, XP, leituras e auxílios foram preservados.`,
					);
				}
				const points = files.map(({ ponto }) => ponto);
				const activities = JSON.stringify(
					files.flatMap(({ ponto, atividades }) =>
						atividades.map(({ id, titulo, questoes }) => ({
							point: ponto,
							slug: id,
							title: titulo,
							entries: questoes.map(dataOf),
						})),
					),
				);
				await tx.$executeRaw`INSERT INTO "LearningTrail" (slug,name) VALUES ('fmc','Fundamentos Matemáticos da Computação I') ON CONFLICT (slug) DO NOTHING`;
				await tx.$executeRaw`
					INSERT INTO "TrailPoint" ("trailSlug",number)
					SELECT 'fmc', number FROM unnest(${points}::int[]) AS point(number)
					ON CONFLICT ("trailSlug",number) DO NOTHING`;
				await tx.$executeRaw`
					DELETE FROM "TrailPointContent" c USING "TrailPoint" p
					WHERE c."pointId"=p.id AND p."trailSlug"='fmc' AND p.number=ANY(${points}::int[])`;
				await tx.$executeRaw`
					DELETE FROM "LearningActivity" a USING "TrailPoint" p
					WHERE a."pointId"=p.id AND p."trailSlug"='fmc' AND p.number=ANY(${points}::int[])
						AND NOT EXISTS (
							SELECT 1 FROM jsonb_to_recordset(${activities}::jsonb) AS incoming(point int, slug text)
							WHERE incoming.point=p.number AND incoming.slug=a.slug
						)`;
				await tx.$executeRaw`
					INSERT INTO "LearningActivity" ("pointId",slug,title)
					SELECT p.id, incoming.slug, incoming.title
					FROM jsonb_to_recordset(${activities}::jsonb) AS incoming(point int, slug text, title text)
					JOIN "TrailPoint" p ON p."trailSlug"='fmc' AND p.number=incoming.point
					ON CONFLICT ("pointId",slug) DO UPDATE SET title=EXCLUDED.title`;
				await tx.$executeRaw`
					INSERT INTO "LearningEntry" ("activityId",number,position,mode,type,prompt,media,payload,answer,content)
					SELECT a.id, e.number, e.position, e.mode::"LearningEntryMode", e.type::"LearningQuestionType",
						e.prompt, e.media, e.payload, e.answer, e.content
					FROM jsonb_to_recordset(${activities}::jsonb) AS incoming(point int, slug text, entries jsonb)
					JOIN "TrailPoint" p ON p."trailSlug"='fmc' AND p.number=incoming.point
					JOIN "LearningActivity" a ON a."pointId"=p.id AND a.slug=incoming.slug
					CROSS JOIN LATERAL jsonb_to_recordset(incoming.entries) AS e(
						number int, position int, mode text, type text, prompt text, media jsonb, payload jsonb, answer jsonb, content jsonb
					)
					ON CONFLICT ("activityId",number) DO UPDATE SET
						position=EXCLUDED.position,mode=EXCLUDED.mode,type=EXCLUDED.type,prompt=EXCLUDED.prompt,
						media=EXCLUDED.media,payload=EXCLUDED.payload,answer=EXCLUDED.answer,content=EXCLUDED.content`;
				await tx.$executeRaw`
					DELETE FROM "LearningEntry" e USING "LearningActivity" a, "TrailPoint" p
					WHERE e."activityId"=a.id AND a."pointId"=p.id
						AND p."trailSlug"='fmc' AND p.number=ANY(${points}::int[])
						AND NOT EXISTS (
							SELECT 1
							FROM jsonb_to_recordset(${activities}::jsonb) AS incoming(point int, slug text, entries jsonb)
							CROSS JOIN LATERAL jsonb_to_recordset(incoming.entries) AS expected(number int)
							WHERE incoming.point=p.number AND incoming.slug=a.slug AND expected.number=e.number
						)`;
				console.log(
					`Publicados ${files.length} pontos em uma transação, sem alterar as outras trilhas.`,
				);
			},
			{ isolationLevel: "Serializable", timeout: 120000 },
		);
	} finally {
		await db.$disconnect();
	}
}
