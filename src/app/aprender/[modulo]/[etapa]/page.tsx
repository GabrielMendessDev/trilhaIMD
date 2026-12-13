import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "~/app/_components/action-link";
import { DashboardLayout, Icon } from "~/app/_components/dashboard";
import { elementarCurriculum } from "~/domain/elementar-curriculum";
import { getPublishedPoints } from "~/server/learning";
import { ContentPanel } from "../../_etapa/content";
import { PublishedLesson } from "../../_etapa/published-lesson";
import { stagesByTrail } from "../../_etapa/stages";
import trailStyles from "../../trail.module.css";
import {
	stageChallenge,
	trailMapHref,
	trails,
	trailUnit,
	visibleTrailLength,
} from "../../trails";

type PageProps = {
	params: Promise<{ modulo: string; etapa: string }>;
	searchParams: Promise<{
		item?: string;
		material?: string;
		retorno?: string;
		rodada?: string;
	}>;
};

async function getStage(params: PageProps["params"]) {
	const { modulo, etapa } = await params;
	const trail = trails.find((t) => t.id === modulo),
		number = Number(etapa);
	if (!trail || String(number) !== etapa || !trail.positions[number - 1])
		notFound();
	const points = await getPublishedPoints();
	const point = points?.find(
		(p) => p.trail === trail.id && p.number === number,
	);
	const publishedCount =
		points?.filter((p) => p.trail === trail.id).length ?? 0;
	const visibleLength = visibleTrailLength(trail, publishedCount);
	if (number > visibleLength) notFound();
	const title =
		point?.title ??
		(trail.id === "elementar"
			? elementarCurriculum.passos[number - 1]?.titulo
			: undefined) ??
		stageChallenge(number, trail.id, publishedCount) ??
		`Etapa ${number}`;
	return { trail, number, point, publishedCount, visibleLength, title };
}

export async function generateMetadata({
	params,
}: PageProps): Promise<Metadata> {
	const { trail, number, point, title } = await getStage(params);
	return {
		title: `${title} · ${trail.label}`,
		description: point
			? `Estude ${title} no seu ritmo na etapa ${number} da trilha de ${trail.name}.`
			: undefined,
		alternates: { canonical: `/aprender/${trail.id}/${number}` },
	};
}

export default async function StagePage({ params, searchParams }: PageProps) {
	const [
		query,
		{ trail, number, point, publishedCount, visibleLength, title },
	] = await Promise.all([searchParams, getStage(params)]);
	const preview = stagesByTrail[trail.id]?.[number];
	const unit = trailUnit(trail.id, number, publishedCount);
	return (
		<DashboardLayout
			active="/aprender"
			lesson={{
				backHref: trailMapHref(trail.id, number),
				unit: `Unidade ${unit}`,
			}}
		>
			<div
				className={`lesson-workbench ${trailStyles.trailTheme}`}
				data-trail={trail.id}
			>
				<header className="lesson-context">
					<div>
						<p>
							{trail.name} · Unidade {unit}
						</p>
						<h1>{title}</h1>
					</div>
					<span>
						Lição <b>{number}</b>/{visibleLength}
					</span>
				</header>
				{point ? (
					<PublishedLesson
						entryKey={query.item}
						feedbackKey={query.retorno}
						feedbackRound={query.rodada === "2" ? 2 : 1}
						materialKey={query.material}
						point={point}
					/>
				) : preview && "content" in preview ? (
					<section className="lesson-exploration">
						<p className="exploration-note">
							<Icon className="size-4" name="book" />
							Leitura de exploração · este material não registra XP ou
							conclusão.
						</p>
						<ContentPanel content={preview.content} />
						<Link className="ui-button" href={trailMapHref(trail.id, number)}>
							Voltar ao mapa
						</Link>
					</section>
				) : (
					<section className="journey-empty">
						<Icon className="size-12" name="lock" />
						<h2>Uma nova etapa está a caminho</h2>
						<p>
							O conteúdo desta lição está sendo preparado. Explore o mapa e os
							materiais disponíveis da disciplina.
						</p>
						<Link className="ui-button" href={trailMapHref(trail.id, number)}>
							Voltar ao mapa
						</Link>
					</section>
				)}
			</div>
		</DashboardLayout>
	);
}
