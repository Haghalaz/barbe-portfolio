import { Reveal, RevealItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Project } from "@/data/projects";

/** Vídeos do projeto (player de embed do Behance/Adobe). */
export function ProjectVideos({ project }: { project: Project }) {
	if (!project.videos?.length) return null;

	return (
		<section aria-label="Audiovisual" className="mt-section">
			<Reveal>
				<RevealItem>
					<SectionHeading eyebrow="Audiovisual" title="Em movimento" />
				</RevealItem>
				<div className="mt-10 grid gap-6 md:grid-cols-[repeat(auto-fit,minmax(20rem,1fr))]">
					{project.videos.map((src, i) => (
						<RevealItem
							key={src}
							className="relative aspect-video overflow-hidden rounded-card border-2 border-cocoa bg-ink shadow-retro-sm"
						>
							<iframe
								src={src}
								title={`${project.title} — vídeo ${i + 1}`}
								loading="lazy"
								allow="fullscreen; picture-in-picture"
								allowFullScreen
								className="absolute inset-0 size-full"
							/>
						</RevealItem>
					))}
				</div>
			</Reveal>
		</section>
	);
}
