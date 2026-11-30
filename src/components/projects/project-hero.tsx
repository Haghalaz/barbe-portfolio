import { Link } from "@tanstack/react-router";
import { ArrowLeft, Maximize2 } from "lucide-react";
import { Sparkle } from "@/components/ui/decorations";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { Tag } from "@/components/ui/tag";
import { categorySlugs, type Project } from "@/data/projects";
import type { GalleryEntry } from "@/lib/gallery";
import { ProjectCover } from "./project-cover";

type ProjectHeroProps = {
	project: Project;
	/** Imagem em destaque (abre o lightbox). Sem ela, usa a capa. */
	highlight?: GalleryEntry;
	onOpen: (index: number) => void;
};

export function ProjectHero({ project, highlight, onOpen }: ProjectHeroProps) {
	return (
		<Reveal immediate className="@container">
			<RevealItem>
				<Link
					to="/projetos"
					className="inline-flex items-center gap-2 rounded-pill py-1 text-sm font-bold text-cocoa-soft transition-colors hover:text-coral"
				>
					<ArrowLeft className="size-4" aria-hidden />
					Todos os projetos
				</Link>
			</RevealItem>

			<div className="mt-6 grid items-center gap-10 @4xl:grid-cols-[minmax(0,1fr)_19rem] @4xl:gap-14">
				<div>
					<RevealItem className="flex flex-wrap items-center gap-2">
						{project.categories.map((c) => (
							<Link
								key={c}
								to="/projetos"
								search={{ categoria: categorySlugs[c] }}
							>
								<Tag tone="solid" className="hover:bg-coral hover:text-white">
									{c}
								</Tag>
							</Link>
						))}
					</RevealItem>
					<RevealItem>
						<ProjectTitle title={project.title} />
						<p className="mt-5 max-w-2xl text-lead text-cocoa/85">
							{project.summary}
						</p>
					</RevealItem>
				</div>

				<RevealItem>
					<ProjectFacts project={project} />
				</RevealItem>
			</div>

			<RevealItem className="mt-10">
				{highlight ? (
					<button
						type="button"
						onClick={() => onOpen(highlight.index)}
						aria-label={`Ampliar: ${highlight.alt}`}
						className="group relative mx-auto block w-full overflow-hidden rounded-card border-2 border-cocoa bg-white shadow-retro focus-visible:outline-offset-4"
						style={{
							aspectRatio: highlight.aspectRatio,
							maxWidth: `min(100%, calc(72vh * ${highlight.aspectRatio}))`,
						}}
					>
						<img
							src={highlight.src}
							alt=""
							fetchPriority="high"
							decoding="async"
							className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.02]"
						/>
						<span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-pill border-2 border-cocoa bg-white px-4 py-2 text-sm font-bold text-cocoa opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
							<Maximize2 className="size-4" aria-hidden />
							Ampliar
						</span>
					</button>
				) : (
					<ProjectCover
						project={project}
						priority
						className="aspect-[808/632] rounded-card border-2 border-cocoa shadow-retro"
					/>
				)}
			</RevealItem>
		</Reveal>
	);
}

/** Título; o trecho após " · " vira uma segunda linha menor, em coral. */
function ProjectTitle({ title }: { title: string }) {
	const [main, sub] = title.split(" · ");
	return (
		<h1 className="mt-4 font-display text-page text-balance">
			{main}
			{sub && <span className="mt-1 block text-section text-coral">{sub}</span>}
		</h1>
	);
}

/** Ficha técnica em formato de cartão (cliente, ano, área, papel). */
function ProjectFacts({ project }: { project: Project }) {
	return (
		<aside
			aria-label="Ficha do projeto"
			className="relative rounded-card border-2 border-cocoa bg-cream px-5 pt-7 pb-5 shadow-retro @4xl:rotate-[1.5deg]"
		>
			<span className="absolute -top-3.5 left-5 inline-flex items-center gap-1.5 rounded-pill border-2 border-cocoa bg-coral px-3 py-1 text-xs font-bold tracking-wider text-white uppercase">
				<Sparkle className="size-3 text-sun" />
				Ficha do projeto
			</span>
			<Sparkle className="absolute top-3 right-4 size-5 text-pink" />

			<dl className="grid grid-cols-2 gap-x-4 gap-y-4">
				{project.client && (
					<Fact label="Cliente" className="col-span-2">
						{project.client}
					</Fact>
				)}
				<Fact label="Ano">
					<span className="font-display text-2xl leading-none text-coral">
						{project.year}
					</span>
				</Fact>
				<Fact label="Área">{project.categories.join(", ")}</Fact>
				<Fact label="Meu papel" className="col-span-2">
					<ul className="space-y-1">
						{project.role.map((r) => (
							<li key={r} className="flex gap-2 leading-snug">
								<span
									aria-hidden="true"
									className="mt-[0.45em] size-1.5 shrink-0 rounded-full bg-coral"
								/>
								{r}
							</li>
						))}
					</ul>
				</Fact>
			</dl>
		</aside>
	);
}

function Fact({
	label,
	className,
	children,
}: {
	label: string;
	className?: string;
	children: React.ReactNode;
}) {
	return (
		<div className={className}>
			<dt className="text-[11px] font-bold tracking-[0.18em] text-cocoa-soft uppercase">
				{label}
			</dt>
			<dd className="mt-1 font-semibold leading-snug">{children}</dd>
		</div>
	);
}
