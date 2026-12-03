"use client";

import { type FormEvent, useId, useRef, useState } from "react";
import { Icon } from "./icon";
import styles from "./product-feedback.module.css";
import { sendProductFeedback } from "./send-product-feedback";

const ratings = [0, 1, 2, 3, 4, 5];
const email = "trilbit.imd.app@gmail.com";

export function ProductFeedback() {
	const dialog = useRef<HTMLDialogElement>(null);
	const trigger = useRef<HTMLButtonElement>(null);
	const request = useRef<{ content: string; id: string } | null>(null);
	const heading = useId();
	const [rating, setRating] = useState<number | null>(null);
	const [pending, setPending] = useState(false);
	const [sent, setSent] = useState(false);
	const [error, setError] = useState("");

	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (pending) return;
		const form = event.currentTarget;
		const values = new FormData(form);
		const content = JSON.stringify(Array.from(values));
		if (request.current?.content !== content) {
			request.current = { content, id: crypto.randomUUID() };
		}
		values.set("id", request.current.id);
		setPending(true);
		setError("");
		try {
			const failure = await sendProductFeedback(values);
			if (failure) {
				setError(failure);
				return;
			}
			form.reset();
			setRating(null);
			setSent(true);
			request.current = null;
		} catch {
			setError("A conexão falhou. Tente enviar novamente.");
		} finally {
			setPending(false);
		}
	}

	return (
		<>
			<button
				aria-haspopup="dialog"
				className={styles.trigger}
				onClick={() => {
					setSent(false);
					dialog.current?.showModal();
				}}
				ref={trigger}
				type="button"
			>
				<Icon name="message" />
				Feedback
			</button>
			<dialog
				aria-labelledby={heading}
				className={styles.dialog}
				onClose={() => trigger.current?.focus()}
				ref={dialog}
			>
				<div className={styles.body}>
					<div className={styles.header}>
						<h2 id={heading}>Feedback sobre o trilbit</h2>
						<button
							aria-label="Fechar feedback"
							className={styles.close}
							onClick={() => dialog.current?.close()}
							type="button"
						>
							<svg aria-hidden="true" viewBox="0 0 24 24">
								<path d="m6 6 12 12M18 6 6 18" />
							</svg>
						</button>
					</div>
					{sent ? (
						<p className={styles.success} role="status">
							Feedback enviado. Valeu por ajudar a melhorar o trilbit!
						</p>
					) : (
						<form className={styles.form} onSubmit={submit}>
							<fieldset className={styles.fields} disabled={pending}>
								<label>
									Título
									<input maxLength={120} name="title" required />
								</label>
								<label>
									Mensagem
									<textarea maxLength={3000} name="message" required rows={4} />
								</label>
								<fieldset className={styles.rating}>
									<legend>Avaliação de 0 a 5 estrelas</legend>
									<div className={styles.stars}>
										{ratings.map((value) => (
											<label
												data-filled={
													rating !== null && value > 0 && value <= rating
												}
												key={value}
											>
												<input
													aria-label={`${value} ${value === 1 ? "estrela" : "estrelas"}`}
													checked={rating === value}
													name="rating"
													onChange={() => setRating(value)}
													required
													type="radio"
													value={value}
												/>
												{value === 0 ? (
													<span aria-hidden="true">0</span>
												) : (
													<Icon name="star" />
												)}
											</label>
										))}
									</div>
								</fieldset>
							</fieldset>
							{error && (
								<p className={styles.error} role="alert">
									{error}
								</p>
							)}
							<button
								className="ui-button"
								data-variant="primary"
								disabled={pending}
								type="submit"
							>
								{pending ? "Enviando…" : "Enviar feedback"}
							</button>
						</form>
					)}
					<footer className={styles.contact}>
						E-mail da equipe
						<a className="ui-link" href={`mailto:${email}`}>
							{email}
						</a>
					</footer>
				</div>
			</dialog>
		</>
	);
}
