import Link from "next/link";
import { ActionButton } from "~/app/_components/action-button";
import { enterAdmin } from "./actions";
import styles from "./styles.module.css";
export function AdminSignIn({
	available,
	firstAccess,
	invalid,
	requiresSetupToken,
	weakEnvironmentPassword,
}: {
	available: boolean;
	firstAccess: boolean;
	invalid: boolean;
	requiresSetupToken: boolean;
	weakEnvironmentPassword: boolean;
}) {
	return (
		<main className={styles.signIn}>
			<Link className="ui-link" href="/">
				trilbit
			</Link>
			<h1>Painel administrativo</h1>
			<p>
				{requiresSetupToken && available
					? "No primeiro acesso, informe admin como usuário e o token de configuração como senha temporária."
					: firstAccess && available
						? "No primeiro acesso, use admin como usuário e senha para iniciar a configuração."
						: "Entre para consultar as métricas do trilbit."}
			</p>
			{weakEnvironmentPassword && (
				<p role="status">
					A senha definida no ambiente precisa ter pelo menos 16 caracteres. Use
					o primeiro acesso para configurar uma nova senha.
				</p>
			)}
			{available ? (
				<form action={enterAdmin} className={styles.form}>
					<label>
						Usuário
						<input
							autoComplete="username"
							maxLength={256}
							name="username"
							required
						/>
					</label>
					<label>
						{requiresSetupToken ? "Token de configuração" : "Senha"}
						<input
							autoComplete="current-password"
							maxLength={1024}
							name="password"
							required
							type="password"
						/>
					</label>
					{invalid && (
						<p className={styles.error} role="alert">
							Usuário ou senha incorretos.
						</p>
					)}
					<ActionButton
						busyLabel="Entrando…"
						className="ui-button"
						type="submit"
					>
						Entrar
					</ActionButton>
				</form>
			) : (
				<p className={styles.error} role="alert">
					{firstAccess
						? "Defina ADMIN_SETUP_TOKEN no ambiente com um valor aleatório de pelo menos 24 caracteres para iniciar a configuração."
						: "O aplicativo não conseguiu consultar a configuração de acesso. Confira a conexão com o banco e tente novamente."}
				</p>
			)}
		</main>
	);
}
