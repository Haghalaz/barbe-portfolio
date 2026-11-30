import type { Project, ProjectAccent } from "@/data/projects";
import { cn } from "@/lib/utils";

export const accentClasses: Record<ProjectAccent, string> = {
	coral: "bg-coral text-white",
	pink: "bg-pink text-cocoa",
	sun: "bg-sun-deep text-cocoa",
	cream: "bg-cream text-cocoa",
	cocoa: "bg-cocoa text-sun",
};

type ProjectCoverProps = {
	project: Project;
	className?: string;
	/** Imagem principal da página (carregamento prioritário). */
	priority?: boolean;
	/** Classe aplicada à imagem (ex.: zoom no hover). */
	mediaClassName?: string;
};

/** Capa do projeto; a cor de destaque aparece enquanto a imagem carrega. */
export function ProjectCover({
	project,
	className,
	priority,
	mediaClassName,
}: ProjectCoverProps) {
	return (
		<div
			className={cn(
				"relative isolate overflow-hidden",
				accentClasses[project.accent],
				className,
			)}
		>
			<img
				src={project.cover}
				alt={`Capa do projeto ${project.title}`}
				width={808}
				height={632}
				loading={priority ? "eager" : "lazy"}
				decoding="async"
				fetchPriority={priority ? "high" : "auto"}
				className={cn("size-full object-cover", mediaClassName)}
			/>
		</div>
	);
}
