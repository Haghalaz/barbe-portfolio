import { AnimatePresence, motion } from "motion/react";
import { duration, ease } from "@/config/motion";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./project-card";

/**
 * Ritmo editorial assimétrico: o padrão se repete a cada 5 itens.
 * No mobile todos ocupam a largura total.
 */
const layoutPattern = [
	{ span: "md:col-span-7", aspect: "wide" },
	{ span: "md:col-span-5 md:mt-28", aspect: "square" },
	{ span: "md:col-span-5", aspect: "tall" },
	{ span: "md:col-span-7 md:mt-20", aspect: "wide" },
	{ span: "md:col-span-12", aspect: "cinema" },
] as const;

export function ProjectGrid({ projects }: { projects: Project[] }) {
	return (
		<motion.ul
			layout
			className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-12 md:gap-y-16"
		>
			<AnimatePresence mode="popLayout" initial={false}>
				{projects.map((project, i) => {
					const cell = layoutPattern[i % layoutPattern.length];
					return (
						<motion.li
							key={project.slug}
							layout
							initial={{ opacity: 0, y: 24, scale: 0.97 }}
							animate={{ opacity: 1, y: 0, scale: 1 }}
							exit={{ opacity: 0, scale: 0.95 }}
							transition={{ duration: duration.base, ease: ease.out }}
							className={cn(cell.span)}
						>
							<ProjectCard project={project} aspect={cell.aspect} index={i} />
						</motion.li>
					);
				})}
			</AnimatePresence>
		</motion.ul>
	);
}
