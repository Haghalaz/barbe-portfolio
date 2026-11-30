import { createFileRoute, notFound } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Page } from "@/components/layout/page";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectLightbox } from "@/components/projects/project-lightbox";
import { ProjectNavigation } from "@/components/projects/project-navigation";
import { ProjectOverview } from "@/components/projects/project-overview";
import { ProjectVideos } from "@/components/projects/project-videos";
import { pageTitle } from "@/config/site";
import { getNextProject, getProject } from "@/data/projects";
import { flattenGallery } from "@/lib/gallery";

export const Route = createFileRoute("/projetos/$slug")({
	loader: ({ params }) => {
		const project = getProject(params.slug);
		if (!project) throw notFound();
		return { project, next: getNextProject(project.slug) };
	},
	head: ({ loaderData }) => ({
		meta: loaderData
			? [
					{ title: pageTitle(loaderData.project.title) },
					{ name: "description", content: loaderData.project.summary },
					{ property: "og:image", content: loaderData.project.cover },
				]
			: [],
	}),
	component: ProjectPage,
});

function ProjectPage() {
	const { project, next } = Route.useLoaderData();
	const entries = useMemo(() => flattenGallery(project), [project]);
	const highlight = entries.find((e) => e.featured) ?? entries[0];
	const [open, setOpen] = useState<number | null>(null);

	return (
		<Page key={project.slug}>
			<article>
				<ProjectHero project={project} highlight={highlight} onOpen={setOpen} />
				<ProjectOverview project={project} />
				<ProjectVideos project={project} />
				<ProjectGallery
					entries={entries}
					onOpen={setOpen}
					highlightIndex={highlight?.index}
				/>
				<ProjectNavigation project={project} next={next} />
			</article>

			<ProjectLightbox
				images={entries}
				index={open}
				onIndexChange={setOpen}
				onClose={() => setOpen(null)}
				title={project.title}
			/>
		</Page>
	);
}
