import Link from "next/link";
import { ActionButton } from "~/app/_components/action-button";
import { changeAdminPassword, completeAdminSetup, leaveAdmin } from "./actions";
import styles from "./styles.module.css";

function NewPasswordFields() {
	return (
		<>
			<label>
				Nova senha (mínimo de 16 caracteres)
				<input
					autoComplete="new-password"
					maxLength={1024}
					minLength={16}
					name="password"
					required
					type="password"
				/>
			</label>
			<label>
				Confirme a nova senha
				<input
					autoComplete="new-password"
					maxLength={1024}
					minLength={16}
					name="confirmPassword"
					required
					type="password"
				/>
			</label>
		</>
	);
}

export function AdminSetup({ invalid }: { invalid: boolean }) {
	return (
		<main className={styles.signIn}>
			<h1>Configure seu acesso ao painel</h1>
			<p>Crie um usuário e uma senha para consultar as métricas.</p>
			<form action={completeAdminSetup} className={styles.form}>
				<label>
					Usuário
					<input
						autoComplete="username"
						maxLength={128}
						minLength={3}
						name="username"
						required
					/>
				</label>
				<NewPasswordFields />
				{invalid && (
					<p className={styles.error} role="alert">
						Confira o usuário e a confirmação da senha.
					</p>
				)}
				<ActionButton busyLabel="Salvando…" className="ui-button" type="submit">
					Salvar e entrar
				</ActionButton>
			</form>
			<form action={leaveAdmin} className={styles.form}>
				<ActionButton busyLabel="Saindo…" className="ui-link" type="submit">
					Sair
				</ActionButton>
			</form>
		</main>
	);
}

export function AdminPassword({ invalid }: { invalid: boolean }) {
	return (
		<main className={styles.signIn}>
			<Link className="ui-link" href="/admin/dashboard">
				Voltar ao painel
			</Link>
			<h1>Alterar senha do painel</h1>
			<form action={changeAdminPassword} className={styles.form}>
				<label>
					Senha atual
					<input
						autoComplete="current-password"
						maxLength={1024}
						name="currentPassword"
						required
						type="password"
					/>
				</label>
				<NewPasswordFields />
				{invalid && (
					<p className={styles.error} role="alert">
						Confira a senha atual, escolha uma senha diferente e confirme a nova
						senha.
					</p>
				)}
				<ActionButton busyLabel="Salvando…" className="ui-button" type="submit">
					Salvar nova senha
				</ActionButton>
			</form>
		</main>
	);
}
