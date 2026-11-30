import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { spring } from "@/config/motion";
import {
	activeCategories,
	type Category,
	categorySlugs,
	filterProjects,
} from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Filtros como links (search param `?categoria=`), então cada filtro tem
 * URL própria, funciona com voltar/avançar e pode ser compartilhado.
 */
export function CategoryFilter({ active }: { active?: Category }) {
	const options: { label: string; slug?: string; count: number }[] = [
		{ label: "Todos", count: filterProjects().length },
		...activeCategories.map((c) => ({
			label: c,
			slug: categorySlugs[c],
			count: filterProjects(c).length,
		})),
	];

	return (
		<nav aria-label="Filtrar projetos por categoria">
			<ul className="-mx-gutter flex gap-2 overflow-x-auto px-gutter pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
				{options.map((opt) => {
					const isActive =
						opt.slug === (active ? categorySlugs[active] : undefined);
					return (
						<li key={opt.label} className="shrink-0">
							<Link
								to="/projetos"
								search={opt.slug ? { categoria: opt.slug } : {}}
								resetScroll={false}
								aria-current={isActive ? "true" : undefined}
								className={cn(
									"relative flex h-11 items-center gap-2 rounded-pill border-2 border-cocoa px-4 text-sm font-bold transition-colors duration-200",
									isActive
										? "text-sun"
										: "bg-white/60 text-cocoa hover:bg-white",
								)}
							>
								{isActive && (
									<motion.span
										layoutId="category-filter-active"
										transition={spring}
										className="absolute -inset-0.5 rounded-pill bg-cocoa"
									/>
								)}
								<span className="relative">{opt.label}</span>
								<span
									className={cn(
										"relative grid min-w-6 place-items-center rounded-pill px-1.5 text-[11px] leading-5",
										isActive ? "bg-sun text-cocoa" : "bg-cocoa/10",
									)}
								>
									{opt.count}
								</span>
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}
