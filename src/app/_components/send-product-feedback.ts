"use server";

import { z } from "zod";
import { db } from "~/server/db";

const feedback = z.object({
	id: z.string().uuid(),
	title: z.string().trim().min(1).max(120),
	message: z.string().trim().min(1).max(3000),
	rating: z
		.string()
		.regex(/^[1-5]$/)
		.transform(Number),
});

export async function sendProductFeedback(form: FormData) {
	const result = feedback.safeParse({
		id: form.get("id"),
		title: form.get("title"),
		message: form.get("message"),
		rating: form.get("rating"),
	});
	if (!result.success) {
		return "Preencha o título, a mensagem e escolha de 1 a 5 estrelas.";
	}
	try {
		await db.productFeedback.createMany({
			data: result.data,
			skipDuplicates: true,
		});
		return null;
	} catch {
		console.error("Falha ao registrar feedback do produto.");
		return "Não foi possível enviar seu feedback agora. Tente novamente.";
	}
}
