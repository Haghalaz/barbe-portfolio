import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { spring } from "@/config/motion";
import { navItems } from "@/config/site";
import { useIsActive } from "@/hooks/use-active-nav";
import { cn } from "@/lib/utils";

/**
 * Navegação em cápsula branca. O item ativo expande, mostra o rótulo e
 * recebe o indicador preto animado (layoutId).
 */
export function NavPill({ className }: { className?: string }) {
	const isActive = useIsActive();

	return (
		<nav aria-label="Navegação principal" className={className}>
			<ul className="flex items-center gap-1 rounded-[22px] bg-white p-1.5 shadow-[0_10px_30px_-12px_rgb(56_38_25/0.45)]">
				{navItems.map(({ to, label, icon: Icon }) => {
					const active = isActive(to);
					return (
						<li key={to}>
							<Link
								to={to}
								aria-current={active ? "page" : undefined}
								aria-label={label}
								title={label}
								className={cn(
									"relative flex h-11 items-center gap-2 rounded-2xl px-3 text-sm font-bold transition-colors duration-200",
									active ? "text-white" : "text-cocoa/55 hover:text-cocoa",
								)}
							>
								{active && (
									<motion.span
										layoutId="nav-pill-active"
										transition={spring}
										className="absolute inset-0 rounded-2xl bg-ink"
									/>
								)}
								<Icon className="relative size-5 shrink-0" aria-hidden />
								{active && (
									<motion.span
										initial={{ opacity: 0, width: 0 }}
										animate={{ opacity: 1, width: "auto" }}
										transition={{ duration: 0.25 }}
										className="relative overflow-hidden whitespace-nowrap"
										aria-hidden
									>
										{label}
									</motion.span>
								)}
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}
