import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
	eyebrow?: string;
	title: ReactNode;
	as?: "h1" | "h2";
	size?: "page" | "section";
	className?: string;
	children?: ReactNode;
	id?: string;
};

export function SectionHeading({
	eyebrow,
	title,
	as: Heading = "h2",
	size = "section",
	className,
	children,
	id,
}: SectionHeadingProps) {
	return (
		<header className={cn("max-w-3xl space-y-4", className)}>
			{eyebrow && (
				<p className="flex items-center gap-3 text-sm font-bold tracking-[0.18em] text-cocoa-soft uppercase">
					<span aria-hidden className="h-0.5 w-8 rounded-full bg-coral" />
					{eyebrow}
				</p>
			)}
			<Heading
				id={id}
				className={cn(
					"font-display text-cocoa text-balance",
					size === "page" ? "text-page" : "text-section",
				)}
			>
				{title}
			</Heading>
			{children && (
				<div className="text-lead text-cocoa/85 text-pretty">{children}</div>
			)}
		</header>
	);
}
