import "~/styles/globals.css";

import type { Metadata } from "next";
import { cookies } from "next/headers";
import { analyticsEnabled } from "~/server/analytics";
import { AnalyticsClient } from "./_components/analytics-client";
import { FeedbackProvider } from "./_components/feedback";
import { siteUrl } from "./_site";

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: "trilbit | Trilhas de estudo para o BTI do IMD/UFRN",
		template: "%s | trilbit",
	},
	description:
		"Estude Matemática Elementar e Fundamentos de Matemática para Computação no trilbit, com lições e exercícios comentados para estudantes do BTI do IMD/UFRN.",
	icons: {
		icon: {
			url: "/brand/trilbit-mark1.svg",
			type: "image/svg+xml",
			sizes: "any",
		},
	},
};

export default async function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	const theme =
		(await cookies()).get("trilbit-theme")?.value === "dark" ? "dark" : "light";

	return (
		<html data-theme={theme} lang="pt-BR" suppressHydrationWarning>
			<body>
				<FeedbackProvider>{children}</FeedbackProvider>
				{analyticsEnabled() && <AnalyticsClient />}
			</body>
		</html>
	);
}
