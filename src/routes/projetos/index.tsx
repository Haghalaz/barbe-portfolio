import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/layout/page";
import { CategoryFilter } from "@/components/projects/category-filter";
import { ProjectGrid } from "@/components/projects/project-grid";
import { Squiggle } from "@/components/ui/decorations";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageTitle } from "@/config/site";
import { categoryFromSlug, filterProjects } from "@/data/projects";

type ProjectsSearch = { categoria?: string };

export const Route = createFileRoute("/projetos/")({
	validateSearch: (search: Record<string, unknown>): ProjectsSearch => {
		const slug =
			typeof search.categoria === "string" ? search.categoria : undefined;
		return categoryFromSlug(slug) ? { categoria: slug } : {};
	},
	head: () => ({
		meta: [
			{ title: pageTitle("Projetos") },
			{
				name: "description",
				content:
					"Projetos de branding, social media, publicidade, ilustração, editorial, audiovisual e UI/UX da Bárbara.",
			},
		],
	}),
	component: ProjectsPage,
});

function ProjectsPage() {
	const { categoria } = Route.useSearch();
	const active = categoryFromSlug(categoria);
	const list = filterProjects(active);

	return (
		<Page>
			<Reveal immediate className="relative">
				<RevealItem>
					<SectionHeading
						as="h1"
						size="page"
						eyebrow="Portfólio"
						title={
							<>
								Projetos{" "}
								<span className="relative inline-block pb-[0.25em] text-coral">
									selecionados
									<Squiggle className="absolute bottom-0 left-0 w-[70%] text-pink" />
								</span>
							</>
						}
					>
						<p>
							Branding, social media, publicidade, ilustração, editorial,
							audiovisual e interfaces — trabalhos que unem estratégia e
							personalidade.
						</p>
					</SectionHeading>
				</RevealItem>

				<RevealItem className="mt-10">
					<CategoryFilter active={active} />
				</RevealItem>

				<RevealItem>
					<p
						className="mt-4 text-sm font-medium text-cocoa-soft"
						aria-live="polite"
					>
						{list.length} {list.length === 1 ? "projeto" : "projetos"}
						{active ? ` em ${active}` : ""}
					</p>
				</RevealItem>
			</Reveal>

			<div className="mt-12">
				<ProjectGrid projects={list} />
			</div>
		</Page>
	);
}
