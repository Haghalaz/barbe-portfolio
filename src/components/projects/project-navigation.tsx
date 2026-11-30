import { Link } from "@tanstack/react-router";
import {
	ArrowLeft,
	ArrowUpRight,
	Info,
	type LucideIcon,
	Users,
	Wrench,
} from "lucide-react";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Sparkle } from "@/components/ui/decorations";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { fadeUp } from "@/config/motion";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { NextProject } from "./next-project";

/** Encerramento do case: ferramentas, créditos, informações, voltar e próximo. */
export function ProjectNavigation({
	project,
	next,
}: {
	project: Project;
	next: Project;
}) {
	const lists = [
		{ title: "Créditos", icon: Users, items: project.credits },
		{ title: "Informações complementares", icon: Info, items: project.notes },
	].filter((b) => b.items?.length);
	const hasInfo = project.tools.length > 0 || lists.length > 0;

	return (
		<footer className="mt-section">
			{hasInfo && (
				<Reveal className="relative rounded-card border-2 border-cocoa bg-cream px-6 pt-10 pb-8 shadow-retro sm:px-10">
					<span className="absolute -top-3.5 left-6 inline-flex items-center gap-1.5 rounded-pill border-2 border-cocoa bg-coral px-3 py-1 text-xs font-bold tracking-wider text-white uppercase sm:left-10">
						<Sparkle className="size-3 text-sun" />
						Bastidores
					</span>

					{project.tools.length > 0 && (
						<RevealItem>
							<BlockTitle icon={Wrench}>Ferramentas</BlockTitle>
							<motion.ul
								className="mt-4 flex flex-wrap gap-2.5"
								variants={{
									visible: { transition: { staggerChildren: 0.05 } },
								}}
							>
								{project.tools.map((tool, i) => (
									<motion.li
										key={tool}
										variants={fadeUp}
										whileHover={{ y: -3, rotate: i % 2 ? 2 : -2 }}
										className="rounded-pill border-2 border-cocoa bg-white px-4 py-2 font-semibold shadow-retro-sm"
									>
										{tool}
									</motion.li>
								))}
							</motion.ul>
						</RevealItem>
					)}

					{lists.length > 0 && (
						<div
							className={cn(
								"grid gap-8 md:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]",
								project.tools.length > 0 &&
									"mt-8 border-t-2 border-dashed border-cocoa/25 pt-8",
							)}
						>
							{lists.map((block) => (
								<RevealItem key={block.title}>
									<BlockTitle icon={block.icon}>{block.title}</BlockTitle>
									<ul className="mt-3 space-y-2">
										{block.items?.map((item) => (
											<li key={item} className="flex gap-2.5 leading-relaxed">
												<span
													aria-hidden="true"
													className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-coral"
												/>
												{item}
											</li>
										))}
									</ul>
								</RevealItem>
							))}
						</div>
					)}
				</Reveal>
			)}

			<nav
				aria-label="Navegação do projeto"
				className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
			>
				<Link
					to="/projetos"
					className={buttonVariants({ variant: "secondary", size: "md" })}
				>
					<ArrowLeft className="size-5" aria-hidden />
					Voltar aos projetos
				</Link>
				<a
					href={project.behanceUrl}
					target="_blank"
					rel="noopener noreferrer"
					className={buttonVariants({ variant: "ghost", size: "md" })}
				>
					Ver no Behance
					<ArrowUpRight className="size-5" aria-hidden />
					<span className="sr-only">(abre em nova aba)</span>
				</a>
				<NextProject project={next} className="sm:ml-auto sm:max-w-sm" />
			</nav>
		</footer>
	);
}

function BlockTitle({
	icon: Icon,
	children,
}: {
	icon: LucideIcon;
	children: ReactNode;
}) {
	return (
		<h2 className="flex items-center gap-3 font-display text-sub">
			<span className="grid size-9 place-items-center rounded-full border-2 border-cocoa bg-sun text-cocoa">
				<Icon className="size-4" aria-hidden />
			</span>
			{children}
		</h2>
	);
}
