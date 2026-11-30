import { cn } from "@/lib/utils";

/**
 * Borda orgânica (mesmo desenho de `public/border.svg`) usada na transição
 * amarelo → creme. A cor segue `currentColor`.
 */
export function OrganicEdge({ className }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 853 125"
			preserveAspectRatio="none"
			className={cn("block h-16 w-full fill-current sm:h-24", className)}
		>
			<path d="M36.862 62.5412H0V126H853V93.3642C836.186 88.227 799.518 77.9528 787.36 77.9528C772.162 77.9528 735.947 33.834 721.396 33.834C706.845 33.834 613.397 14.4942 604.343 9.65926C595.289 4.82432 541.613 62.5412 527.062 62.5412C512.511 62.5412 495.374 71.3047 488.26 67.3764C481.146 63.448 427.47 77.0462 392.548 77.9528C357.626 78.8593 361.83 51.0584 329.818 48.3388C297.806 45.6191 251.567 3.9175 230.226 0.291295C208.885 -3.33491 136.454 28.0922 126.43 28.0922C116.406 28.0922 88.2748 28.9988 78.8977 28.0922C69.5205 27.1857 42.0356 62.5412 36.862 62.5412Z" />
		</svg>
	);
}
