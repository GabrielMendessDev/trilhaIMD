import "server-only";

import { db } from "./db";

export const feedbackPageSize = 20;
const orderBy = [{ createdAt: "desc" }, { id: "desc" }] as const;

export async function readFeedbackRatings() {
	const groups = await db.productFeedback.groupBy({
		by: ["rating"],
		_count: true,
	});
	const counts = Array.from(
		{ length: 6 },
		(_, rating) => groups.find((group) => group.rating === rating)?._count ?? 0,
	);
	const total = counts.reduce((sum, count) => sum + count, 0);
	const points = counts.reduce((sum, count, rating) => sum + count * rating, 0);
	return { counts, total, average: total ? points / total : null };
}

export async function readFeedbackPage(page: number) {
	return db.productFeedback.findMany({
		orderBy: [...orderBy],
		take: feedbackPageSize,
		skip: (page - 1) * feedbackPageSize,
	});
}

export async function readFeedbackExport() {
	return db.productFeedback.findMany({ orderBy: [...orderBy] });
}
