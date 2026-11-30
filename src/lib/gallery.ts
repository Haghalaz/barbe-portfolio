import type { GalleryImage, Project } from "@/data/projects";

/** Imagem pronta para a grade e o lightbox, com índice global na galeria. */
export type GalleryEntry = GalleryImage & {
	index: number;
	alt: string;
	thumb: string;
	group?: string;
};

/** Miniatura de 640px gerada ao lado da imagem (`01.webp` → `01-sm.webp`). */
export function thumbnailSrc(src: string) {
	return src.replace(/\.webp$/, "-sm.webp");
}

/** Achata os grupos em uma lista única (ordem de navegação do lightbox). */
export function flattenGallery(project: Project): GalleryEntry[] {
	let index = 0;
	return project.gallery.flatMap((group) =>
		group.images.map((image, i) => ({
			...image,
			index: index++,
			group: group.title,
			thumb: thumbnailSrc(image.src),
			alt:
				image.alt ??
				[project.title, group.title, image.caption ?? `imagem ${i + 1}`]
					.filter(Boolean)
					.join(" — "),
		})),
	);
}

export const formatIndex = (n: number) => String(n).padStart(2, "0");
