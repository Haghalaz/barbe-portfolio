import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/** Link compacto para o próximo projeto: miniatura + título + seta. */
export function NextProject({
	project,
	className,
}: {
	project: Project;
	className?: string;
}) {
	const [main] = project.title.split(" · ");
	return (
		<Link
			to="/projetos/$slug"
			params={{ slug: project.slug }}
			aria-label={`Próximo projeto: ${project.title}`}
			className={cn(
				"group flex items-center gap-4 rounded-2xl border-2 border-cocoa bg-white py-2 pr-3 pl-2 shadow-retro-sm transition-[transform,box-shadow] duration-200 ease-out-soft hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-retro",
				className,
			)}
		>
			<img
				src={project.cover}
				alt=""
				width={808}
				height={632}
				loading="lazy"
				decoding="async"
				className="h-14 w-18 shrink-0 rounded-xl object-cover"
			/>
			<span className="min-w-0 flex-1 text-left">
				<span className="block text-[11px] font-bold tracking-[0.16em] text-cocoa-soft uppercase">
					Próximo projeto
				</span>
				<span className="line-clamp-2 font-display text-lg leading-tight transition-colors group-hover:text-coral">
					{main}
				</span>
			</span>
			<span className="grid size-9 shrink-0 place-items-center rounded-full bg-cocoa text-sun transition-transform duration-200 group-hover:translate-x-1">
				<ArrowRight className="size-4" aria-hidden />
			</span>
		</Link>
	);
}
