import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Tag } from "@/components/ui/tag";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectCover } from "./project-cover";

type ProjectCardProps = {
	project: Project;
	/** Proporção da capa — varia para criar ritmo editorial na grade. */
	aspect?: keyof typeof aspectClass;
	index?: number;
	className?: string;
};

const aspectClass = {
	wide: "aspect-[16/10]",
	cinema: "aspect-[16/10] md:aspect-[21/9]",
	tall: "aspect-[4/5]",
	square: "aspect-square",
} as const;

export function ProjectCard({
	project,
	aspect = "wide",
	index,
	className,
}: ProjectCardProps) {
	return (
		<article className={cn("group relative", className)}>
			<Link
				to="/projetos/$slug"
				params={{ slug: project.slug }}
				className="block rounded-card focus-visible:outline-offset-4"
			>
				<div className="relative overflow-hidden rounded-card border-2 border-cocoa shadow-retro-sm transition-[transform,box-shadow] duration-300 ease-out-soft group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:shadow-retro-lg">
					<ProjectCover
						project={project}
						className={aspectClass[aspect]}
						mediaClassName="transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
					/>
					<span
						aria-hidden
						className="absolute right-4 bottom-4 grid size-12 translate-y-2 place-items-center rounded-full border-2 border-cocoa bg-white text-cocoa opacity-0 transition-all duration-300 ease-out-soft group-hover:translate-y-0 group-hover:opacity-100 group-has-focus-visible:translate-y-0 group-has-focus-visible:opacity-100"
					>
						<ArrowUpRight className="size-5" />
					</span>
				</div>

				<div className="mt-4 flex items-start justify-between gap-4 px-1">
					<div className="min-w-0">
						<p className="text-xs font-bold tracking-[0.16em] text-cocoa-soft uppercase">
							{index !== undefined && (
								<span className="mr-2 text-coral">
									{String(index + 1).padStart(2, "0")}
								</span>
							)}
							{project.categories.join(" · ")}
						</p>
						<h3 className="mt-1 font-display text-sub text-cocoa transition-colors group-hover:text-coral">
							{project.title}
						</h3>
					</div>
					{project.year && (
						<span className="shrink-0 pt-0.5 font-display text-lg text-cocoa/70">
							{project.year}
						</span>
					)}
				</div>
			</Link>

			<p className="mt-2 px-1 text-[0.95rem] leading-relaxed text-cocoa/80">
				{project.summary}
			</p>
			<ul
				className="mt-3 flex flex-wrap gap-2 px-1"
				aria-label="Especialidades"
			>
				{project.tags.map((tag) => (
					<li key={tag}>
						<Tag>{tag}</Tag>
					</li>
				))}
			</ul>
		</article>
	);
}
