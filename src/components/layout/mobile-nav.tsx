import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { duration, ease, fadeUp, stagger } from "@/config/motion";
import { navItems, site } from "@/config/site";
import { useIsActive } from "@/hooks/use-active-nav";
import { useLockBodyScroll } from "@/hooks/use-lock-body-scroll";
import { cn } from "@/lib/utils";
import { LocationsBar } from "./locations-bar";
import { RetroComputer } from "./sidebar";

/** Barra superior + menu em tela cheia para telas < lg. */
export function MobileNav() {
	const [open, setOpen] = useState(false);
	const pathname = useLocation({ select: (l) => l.pathname });
	const isActive = useIsActive();
	const panelId = useId();
	const toggleRef = useRef<HTMLButtonElement>(null);

	useLockBodyScroll(open);

	// Fecha ao trocar de rota.
	// biome-ignore lint/correctness/useExhaustiveDependencies: dispara somente na mudança de rota
	useEffect(() => setOpen(false), [pathname]);

	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				setOpen(false);
				toggleRef.current?.focus();
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);

	return (
		<div className="sticky top-0 z-40 lg:hidden">
			<header className="relative z-40 flex h-16 items-center justify-between bg-brand-gradient px-gutter text-white shadow-[0_6px_20px_-12px_rgb(56_38_25/0.6)]">
				<Link to="/" className="font-display text-2xl leading-none">
					Design Portfolio
				</Link>
				<button
					ref={toggleRef}
					type="button"
					aria-expanded={open}
					aria-controls={panelId}
					aria-label={open ? "Fechar menu" : "Abrir menu"}
					onClick={() => setOpen((v) => !v)}
					className="relative z-50 grid size-11 place-items-center rounded-2xl bg-white text-cocoa transition-transform active:scale-95"
				>
					{open ? <X className="size-5" /> : <Menu className="size-5" />}
				</button>
			</header>

			<AnimatePresence>
				{open && (
					<motion.div
						id={panelId}
						role="dialog"
						aria-modal="true"
						aria-label="Menu"
						initial={{ clipPath: "circle(0% at calc(100% - 2.75rem) 2rem)" }}
						animate={{
							clipPath: "circle(150% at calc(100% - 2.75rem) 2rem)",
						}}
						exit={{ clipPath: "circle(0% at calc(100% - 2.75rem) 2rem)" }}
						transition={{ duration: duration.slow, ease: ease.inOut }}
						className="fixed inset-0 z-30 flex flex-col bg-brand-gradient pt-16 text-white"
					>
						<motion.nav
							aria-label="Navegação principal"
							variants={stagger(0.06, 0.15)}
							initial="hidden"
							animate="visible"
							className="flex flex-1 flex-col justify-center gap-1 px-gutter"
						>
							{navItems.map(({ to, label, icon: Icon }, i) => {
								const active = isActive(to);
								return (
									<motion.div key={to} variants={fadeUp}>
										<Link
											to={to}
											aria-current={active ? "page" : undefined}
											className={cn(
												"group flex items-center gap-4 py-2 font-display text-[clamp(2.5rem,10vw,3.5rem)] leading-none",
												!active && "text-white/80",
											)}
										>
											<span className="w-8 font-sans text-sm font-bold text-white/70">
												0{i + 1}
											</span>
											{label}
											<Icon
												aria-hidden
												className={cn(
													"size-7 transition-opacity",
													active ? "opacity-100" : "opacity-0",
												)}
											/>
										</Link>
									</motion.div>
								);
							})}
						</motion.nav>

						<div className="flex items-center gap-4 px-gutter pb-6">
							<RetroComputer className="w-20 shrink-0" />
							<p className="text-sm leading-relaxed font-medium">
								{site.statement}
							</p>
						</div>
						<LocationsBar />
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
