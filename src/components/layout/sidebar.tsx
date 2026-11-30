import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import { Sparkle } from "@/components/ui/decorations";
import { LightRays } from "@/components/ui/light-rays";
import { duration, ease } from "@/config/motion";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { LocationsBar } from "./locations-bar";
import { NavPill } from "./nav-pill";

/** Ilustração do computador retrô com leve flutuação. */
export function RetroComputer({ className }: { className?: string }) {
	const reduce = useReducedMotion();
	return (
		<div className={cn("relative", className)}>
			<motion.img
				src="/computer.png"
				alt="Ilustração de um computador antigo dos anos 90"
				width={210}
				height={210}
				className="relative w-full mix-blend-multiply"
				animate={reduce ? undefined : { y: [0, -6, 0] }}
				transition={{
					duration: 5,
					ease: "easeInOut",
					repeat: Number.POSITIVE_INFINITY,
				}}
			/>
			<Sparkle className="absolute -top-2 -right-1 size-6 text-sun" />
			<Sparkle className="absolute bottom-6 -left-3 size-4 text-white" />
		</div>
	);
}

/** Sidebar fixa (desktop ≥ lg). No mobile é substituída por `MobileNav`. */
export function Sidebar() {
	return (
		<aside className="sticky top-0 hidden h-dvh w-sidebar shrink-0 overflow-hidden bg-brand-gradient lg:block">
			<LightRays color="#F5A3C9" blur={28} count={5} />

			<div className="relative z-10 flex h-full flex-col items-center">
				<NavPill className="mt-7" />

				<motion.div
					initial={{ opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: duration.slower, ease: ease.out, delay: 0.1 }}
					className="flex flex-1 flex-col items-center justify-center px-8 text-center text-white"
				>
					<Link
						to="/"
						className="font-display text-[clamp(2rem,1rem+1.6vw,2.75rem)] leading-[0.95] drop-shadow-[3px_3px_0_rgb(56_38_25/0.35)]"
					>
						Design
						<br />
						Portfolio
					</Link>

					<RetroComputer className="my-6 w-[min(70%,200px)] [@media(max-height:700px)]:my-3 [@media(max-height:700px)]:w-28" />

					<p className="max-w-[26ch] text-[0.95rem] leading-relaxed font-medium text-white/95">
						{site.statement}
					</p>
				</motion.div>

				<LocationsBar />
			</div>
		</aside>
	);
}
