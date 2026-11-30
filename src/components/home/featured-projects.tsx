import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/projects/project-card";
import { buttonIconClass, buttonVariants } from "@/components/ui/button";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { featuredProjects } from "@/data/projects";

export function FeaturedProjects() {
	const [main, ...rest] = featuredProjects;

	return (
		<section className="mt-section">
			<Reveal className="flex flex-wrap items-end justify-between gap-6">
				<RevealItem>
					<SectionHeading
						eyebrow="Projetos em destaque"
						title="Trabalhos recentes"
					/>
				</RevealItem>
				<RevealItem>
					<Link
						to="/projetos"
						className={buttonVariants({ variant: "ghost", size: "md" })}
					>
						Ver todos
						<ArrowRight className={buttonIconClass} aria-hidden />
					</Link>
				</RevealItem>
			</Reveal>

			<Reveal className="@container mt-12">
				<div className="grid gap-x-8 gap-y-14 @3xl:grid-cols-12">
					{main && (
						<RevealItem className="@3xl:col-span-7 @3xl:row-span-2">
							<ProjectCard project={main} aspect="tall" index={0} />
						</RevealItem>
					)}
					{rest.map((project, i) => (
						<RevealItem key={project.slug} className="@3xl:col-span-5">
							<ProjectCard project={project} aspect="wide" index={i + 1} />
						</RevealItem>
					))}
				</div>
			</Reveal>
		</section>
	);
}
