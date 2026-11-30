import { motion } from "motion/react";
import type { ReactNode } from "react";
import { RetroComputer } from "@/components/layout/sidebar";
import { Sparkle } from "@/components/ui/decorations";
import { duration, ease } from "@/config/motion";
import { cn } from "@/lib/utils";

/** Janela de sistema anos 90 — moldura decorativa do contato. */
export function RetroWindow({
	title,
	children,
	className,
}: {
	title: string;
	children?: ReactNode;
	className?: string;
}) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 24, rotate: -4 }}
			animate={{ opacity: 1, y: 0, rotate: 2 }}
			transition={{ duration: duration.slower, ease: ease.out, delay: 0.2 }}
			className={cn(
				"relative overflow-hidden rounded-card border-2 border-cocoa bg-white shadow-retro-lg",
				className,
			)}
		>
			<div className="flex items-center gap-2 border-b-2 border-cocoa bg-cocoa px-4 py-2.5 text-cream">
				<span aria-hidden="true" className="flex gap-1.5">
					<span className="size-3 rounded-full bg-coral" />
					<span className="size-3 rounded-full bg-sun" />
					<span className="size-3 rounded-full bg-pink" />
				</span>
				<span className="ml-2 font-mono text-xs tracking-wider">{title}</span>
			</div>

			<div className="relative bg-cream p-6 [background-image:radial-gradient(rgb(56_38_25/0.08)_1px,transparent_1.2px)] [background-size:14px_14px]">
				<Sparkle className="absolute top-4 right-5 size-5 text-coral" />
				<RetroComputer className="mx-auto w-36 sm:w-44" />
				{children}
			</div>
		</motion.div>
	);
}

/** Barra de progresso retrô, preenchida uma única vez ao aparecer. */
export function RetroProgress({ label }: { label: string }) {
	return (
		<div className="mt-5">
			<p className="flex justify-between font-mono text-[11px] tracking-wider text-cocoa-soft uppercase">
				<span>{label}</span>
				<span>100%</span>
			</p>
			<div className="mt-1.5 h-4 overflow-hidden rounded-md border-2 border-cocoa bg-white p-0.5">
				<motion.div
					className="h-full rounded-sm bg-[repeating-linear-gradient(90deg,var(--color-coral)_0_10px,transparent_10px_13px)]"
					initial={{ width: "0%" }}
					animate={{ width: "100%" }}
					transition={{ duration: 1.6, ease: "easeInOut", delay: 0.6 }}
				/>
			</div>
		</div>
	);
}
