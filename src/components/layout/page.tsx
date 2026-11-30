import { motion } from "motion/react";
import type { ReactNode } from "react";
import { pageTransition } from "@/config/motion";
import { cn } from "@/lib/utils";

/** Wrapper de página: transição de entrada + largura/padding padrão. */
export function Page({
	children,
	className,
	bleed = false,
}: {
	children: ReactNode;
	className?: string;
	/** Sem container central (a página controla a largura). */
	bleed?: boolean;
}) {
	return (
		<motion.div
			variants={pageTransition}
			initial="initial"
			animate="enter"
			className={cn(
				!bleed && "mx-auto w-full max-w-content px-gutter",
				className,
			)}
		>
			{children}
		</motion.div>
	);
}
