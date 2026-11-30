import { Maximize2 } from "lucide-react";
import { motion } from "motion/react";
import type { CSSProperties } from "react";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { fadeUp } from "@/config/motion";
import { formatIndex, type GalleryEntry } from "@/lib/gallery";
import { cn } from "@/lib/utils";

type ProjectGalleryProps = {
	entries: GalleryEntry[];
	onOpen: (index: number) => void;
	/** Imagem já exibida no hero: aparece em tamanho normal na grade. */
	highlightIndex?: number;
};

/**
 * Galeria em grupos (etapas). Cada grupo é uma grade "justificada": as
 * imagens de uma linha dividem a largura na proporção de cada uma, então
 * todas aparecem inteiras, sem corte, e a ordem original é mantida.
 */
export function ProjectGallery({
	entries,
	onOpen,
	highlightIndex,
}: ProjectGalleryProps) {
	if (!entries.length) return null;

	const groups = groupEntries(entries);
	const titled = groups.filter((g) => g.title).length;

	return (
		<section aria-label="Galeria do projeto" className="mt-section">
			<Reveal>
				<RevealItem>
					<SectionHeading
						eyebrow={`Galeria · ${formatIndex(entries.length)} imagens`}
						title="O projeto em imagens"
					>
						<p>Clique em qualquer imagem para ampliar e navegar.</p>
					</SectionHeading>
				</RevealItem>
			</Reveal>

			<div className="mt-12 space-y-14 md:space-y-20">
				{groups.map((group, g) => (
					<div key={group.key}>
						{group.title && titled > 1 && (
							<Reveal className="mb-5 flex items-baseline gap-3 border-b-2 border-cocoa/15 pb-3">
								<RevealItem className="flex items-baseline gap-3">
									<span className="font-display text-lg text-coral">
										{formatIndex(g + 1)}
									</span>
									<h3 className="font-display text-sub">{group.title}</h3>
									<span className="text-sm font-semibold text-cocoa-soft">
										{group.items.length}{" "}
										{group.items.length === 1 ? "imagem" : "imagens"}
									</span>
								</RevealItem>
							</Reveal>
						)}
						<ul className="flex flex-wrap gap-3 [--row-h:150px] [--row-max:360px] md:gap-4 md:[--row-h:220px] md:[--row-max:460px] md:after:flex-[999] md:after:content-['']">
							{group.items.map((entry) => (
								<ProjectGalleryItem
									key={entry.src}
									entry={entry}
									featured={
										Boolean(entry.featured) && entry.index !== highlightIndex
									}
									onOpen={onOpen}
								/>
							))}
						</ul>
					</div>
				))}
			</div>
		</section>
	);
}

export function ProjectGalleryItem({
	entry,
	featured = false,
	onOpen,
}: {
	entry: GalleryEntry;
	featured?: boolean;
	onOpen: (index: number) => void;
}) {
	const ar = entry.aspectRatio;
	const style: CSSProperties = featured
		? { flexBasis: "100%", maxWidth: `min(100%, calc(70vh * ${ar}))` }
		: {
				flexGrow: ar,
				flexBasis: `calc(var(--row-h) * ${ar})`,
				maxWidth: `min(100%, calc(var(--row-max) * ${ar}))`,
			};

	return (
		<motion.li
			variants={fadeUp}
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true, margin: "0px 0px -8% 0px" }}
			style={style}
			className={cn(featured && "mx-auto")}
		>
			<button
				type="button"
				onClick={() => onOpen(entry.index)}
				aria-label={`Ampliar: ${entry.alt}`}
				className="group relative block w-full overflow-hidden rounded-2xl border-2 border-cocoa bg-white shadow-retro-sm transition-[transform,box-shadow] duration-300 ease-out-soft hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-retro focus-visible:outline-offset-4"
				style={{ aspectRatio: ar }}
			>
				<img
					src={featured ? entry.src : entry.thumb}
					srcSet={
						entry.thumb !== entry.src
							? `${entry.thumb} 640w, ${entry.src} 1400w`
							: undefined
					}
					sizes={
						featured
							? "(min-width: 1024px) 1000px, 100vw"
							: "(min-width: 768px) 460px, 90vw"
					}
					alt=""
					loading="lazy"
					decoding="async"
					className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
				/>
				<span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/70 to-transparent p-3 pt-10 text-left text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
					<span className="line-clamp-1 text-sm font-semibold">
						{entry.caption ?? entry.group ?? ""}
					</span>
					<span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-cocoa">
						<Maximize2 className="size-4" aria-hidden />
					</span>
				</span>
			</button>
		</motion.li>
	);
}

function groupEntries(entries: GalleryEntry[]) {
	const groups: { key: string; title?: string; items: GalleryEntry[] }[] = [];
	for (const entry of entries) {
		const last = groups[groups.length - 1];
		if (last && last.title === entry.group) last.items.push(entry);
		else
			groups.push({
				key: `${entry.group ?? "sem-titulo"}-${entry.index}`,
				title: entry.group,
				items: [entry],
			});
	}
	return groups;
}
