import type { MetadataRoute } from "next";
import { getPublishedPoints, getTrailStatus } from "~/server/learning";
import { siteUrl } from "./_site";
import { trails, visibleTrailLength } from "./aprender/trails";

const publicPages = [
	"/",
	"/aprender",
	"/disciplinas",
	"/aprender/elementar/plano",
	"/aprender/fmc/plano",
	"/niveis",
	"/privacidade",
];

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const points = (await getPublishedPoints()) ?? [];
	const coursePages = trails.flatMap((trail) => {
		const { id, positions } = trail;
		const { published } = getTrailStatus(points, null, id);
		const visibleLength = visibleTrailLength(trail, published.length);
		const lessons = published
			.filter(({ number }) => number <= visibleLength && positions[number - 1])
			.map(({ number }) => `/aprender/${id}/${number}`);
		return [`/disciplinas/${id}`, ...lessons];
	});
	return [...publicPages, ...coursePages].map((path) => ({
		url: new URL(path, siteUrl).href,
	}));
}
