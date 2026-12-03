import Link from "next/link";
import type { ReactNode } from "react";
import { ActionButton } from "~/app/_components/action-button";
import { TrilbitLogo } from "~/app/_components/dashboard";
import { Icon } from "~/app/_components/icon";
import { ThemeToggle } from "~/app/_components/theme-toggle";
import { leaveAdmin } from "./actions";
import styles from "./styles.module.css";

export const dashboardPath = "/admin/dashboard";
export const details = {
	acessos: { label: "Acessos", icon: "chart" },
	aprendizagem: { label: "Aprendizagem", icon: "trail" },
	feedbacks: { label: "Feedbacks", icon: "message" },
} as const;
export type Detail = keyof typeof details;

const tabs = [
	{ slug: "", label: "Visão geral", icon: "layers" },
	...Object.entries(details).map(([slug, meta]) => ({ slug, ...meta })),
] as const;

export function AdminShell({
	active = "",
	title,
	description,
	canChangePassword,
	children,
}: {
	active?: Detail | "";
	title: string;
	description?: string;
	canChangePassword: boolean;
	children: ReactNode;
}) {
	return (
		<div className={styles.analytics}>
			<header className={styles.topbar}>
				<div className={styles.header}>
					<TrilbitLogo />
					<div className={styles.actions}>
						<ThemeToggle />
						{canChangePassword && (
							<Link className="ui-link" href={`${dashboardPath}?senha=alterar`}>
								Alterar senha
							</Link>
						)}
						<form action={leaveAdmin}>
							<ActionButton
								busyLabel="Saindo…"
								className="ui-button"
								data-variant="secondary"
								type="submit"
							>
								Sair do painel
							</ActionButton>
						</form>
					</div>
				</div>
				<nav aria-label="Analytics" className={styles.navigation}>
					{tabs.map(({ slug, label, icon }) => (
						<Link
							aria-current={active === slug ? "page" : undefined}
							href={slug ? `${dashboardPath}/${slug}` : dashboardPath}
							key={slug}
						>
							<Icon name={icon} />
							{label}
						</Link>
					))}
				</nav>
			</header>
			<main className={styles.dashboard}>
				<div className={styles.pageHeading}>
					<h1>{title}</h1>
					{description && <p>{description}</p>}
				</div>
				{children}
			</main>
		</div>
	);
}
