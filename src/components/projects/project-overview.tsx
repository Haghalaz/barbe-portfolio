import { Sparkle } from "@/components/ui/decorations";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { Tag } from "@/components/ui/tag";
import type { ProjectOverview as Overview, Project } from "@/data/projects";
import { formatIndex } from "@/lib/gallery";

const topics: { key: keyof Overview; label: string }[] = [
	{ key: "context", label: "Contexto" },
	{ key: "goal", label: "Objetivo" },
	{ key: "challenge", label: "Desafio" },
	{ key: "solution", label: "Solução criativa" },
];

/** "Sobre o projeto": tópicos editoriais + minha participação (primeira pessoa, como o resto do site). */
export function ProjectOverview({ project }: { project: Project }) {
	const blocks = topics.filter((t) => project.overview[t.key]?.length);

	return (
		<section aria-label="Sobre o projeto" className="@container mt-section">
			<Reveal className="grid gap-10 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] @3xl:gap-14">
				<RevealItem className="@3xl:sticky @3xl:top-10 @3xl:self-start">
					<p className="flex items-center gap-3 text-sm font-bold tracking-[0.18em] text-cocoa-soft uppercase">
						<span
							aria-hidden="true"
							className="h-0.5 w-8 rounded-full bg-coral"
						/>
						Sobre o projeto
					</p>
					<h2 className="mt-4 font-display text-section text-balance">
						Do briefing à peça final
					</h2>

					<div className="mt-8 rounded-card border-2 border-cocoa bg-cream p-6 shadow-retro-sm">
						<h3 className="flex items-center gap-2 font-display text-sub">
							<Sparkle className="size-4 text-coral" />
							Minha participação
						</h3>
						<ul className="mt-3 space-y-2">
							{project.role.map((r) => (
								<li key={r} className="flex gap-2.5 leading-snug">
									<span
										aria-hidden="true"
										className="mt-2 size-1.5 shrink-0 rounded-full bg-coral"
									/>
									{r}
								</li>
							))}
						</ul>
						<ul
							className="mt-5 flex flex-wrap gap-2"
							aria-label="Especialidades"
						>
							{project.tags.map((t) => (
								<li key={t}>
									<Tag>{t}</Tag>
								</li>
							))}
						</ul>
					</div>
				</RevealItem>

				<div className="space-y-10">
					{blocks.length ? (
						blocks.map(({ key, label }, i) => (
							<RevealItem
								key={key}
								className="grid gap-3 sm:grid-cols-[3rem_1fr]"
							>
								<span className="font-display text-2xl text-coral">
									{formatIndex(i + 1)}
								</span>
								<div>
									<h3 className="font-display text-sub">{label}</h3>
									<div className="mt-2 space-y-3 text-lead text-cocoa/90">
										{project.overview[key]?.map((p) => (
											<p key={p}>{p}</p>
										))}
									</div>
								</div>
							</RevealItem>
						))
					) : (
						<RevealItem>
							<p className="text-lead text-cocoa/90">{project.summary}</p>
						</RevealItem>
					)}
				</div>
			</Reveal>
		</section>
	);
}
