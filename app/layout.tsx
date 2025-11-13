import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
	title: "Blackjack - Technical Interview",
	description:
		"A simplified Blackjack game built with Next.js, Bun, and TypeScript",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body>{children}</body>
		</html>
	);
}
