import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { duration, ease } from "@/config/motion";
import { useLockBodyScroll } from "@/hooks/use-lock-body-scroll";
import { formatIndex, type GalleryEntry } from "@/lib/gallery";
import { cn } from "@/lib/utils";

type LightboxProps = {
	images: GalleryEntry[];
	/** Índice aberto; `null` fecha o modal. */
	index: number | null;
	onIndexChange: (index: number) => void;
	onClose: () => void;
	/** Nome da galeria, usado no rótulo acessível. */
	title: string;
};

/** Visualização ampliada com navegação, miniaturas, teclado e swipe. */
export function ProjectLightbox({ index, ...props }: LightboxProps) {
	return createPortal(
		<AnimatePresence>
			{index !== null && props.images[index] && (
				<LightboxDialog index={index} {...props} />
			)}
		</AnimatePresence>,
		document.body,
	);
}

const SWIPE_DISTANCE = 70;
const SWIPE_VELOCITY = 450;
/** Abaixo desta proporção, a imagem é exibida em largura total com rolagem. */
const TALL_RATIO = 0.6;

function LightboxDialog({
	images,
	index,
	onIndexChange,
	onClose,
	title,
}: LightboxProps & { index: number }) {
	const dialogRef = useRef<HTMLDivElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);
	const thumbsRef = useRef<HTMLUListElement>(null);
	const direction = useRef(0);
	const total = images.length;
	const image = images[index];
	const isTall = image.aspectRatio < TALL_RATIO;

	const go = (step: number) => {
		direction.current = step;
		onIndexChange((index + step + total) % total);
	};
	const goTo = (i: number) => {
		direction.current = i > index ? 1 : -1;
		onIndexChange(i);
	};

	useLockBodyScroll(true);

	// Foco inicial no botão fechar; devolve o foco a quem abriu ao sair.
	useEffect(() => {
		const opener = document.activeElement as HTMLElement | null;
		closeRef.current?.focus();
		return () => opener?.focus?.();
	}, []);

	// Teclado: ESC, setas, Home/End e foco preso dentro do modal.
	// biome-ignore lint/correctness/useExhaustiveDependencies: `go`/`goTo` mudam a cada render
	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") onClose();
			else if (e.key === "ArrowRight") go(1);
			else if (e.key === "ArrowLeft") go(-1);
			else if (e.key === "Home") goTo(0);
			else if (e.key === "End") goTo(total - 1);
			else if (e.key === "Tab") trapFocus(e, dialogRef.current);
			else return;
			if (e.key !== "Tab") e.preventDefault();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [index, total, onClose]);

	// Pré-carrega as vizinhas e centraliza a miniatura ativa.
	useEffect(() => {
		for (const step of [1, -1]) {
			const neighbor = images[(index + step + total) % total];
			if (neighbor) new Image().src = neighbor.src;
		}
		thumbsRef.current
			?.querySelector<HTMLElement>(`[data-index="${index}"]`)
			?.scrollIntoView({ inline: "center", block: "nearest" });
	}, [index, images, total]);

	const onDragEnd = (_: unknown, { offset, velocity }: PanInfo) => {
		if (offset.x < -SWIPE_DISTANCE || velocity.x < -SWIPE_VELOCITY) go(1);
		else if (offset.x > SWIPE_DISTANCE || velocity.x > SWIPE_VELOCITY) go(-1);
	};

	return (
		<motion.div
			ref={dialogRef}
			role="dialog"
			aria-modal="true"
			aria-label={`Galeria de imagens — ${title}`}
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: duration.base }}
			className="fixed inset-0 z-[60] flex flex-col bg-ink/95 text-cream backdrop-blur-sm"
		>
			{/* Topo: grupo/legenda, contador e fechar */}
			<header className="flex items-center gap-4 px-4 py-3 sm:px-6 sm:py-4">
				<div className="min-w-0 flex-1" aria-live="polite">
					{image.group && (
						<p className="truncate text-[11px] font-bold tracking-[0.18em] text-pink uppercase">
							{image.group}
						</p>
					)}
					<p className="truncate font-display text-lg leading-tight sm:text-xl">
						{image.caption ?? title}
					</p>
				</div>
				<p className="shrink-0 font-display text-lg tabular-nums sm:text-xl">
					<span className="text-coral">{formatIndex(index + 1)}</span>
					<span className="text-cream/50"> / {formatIndex(total)}</span>
				</p>
				<button
					ref={closeRef}
					type="button"
					onClick={onClose}
					aria-label="Fechar galeria"
					className={controlClass}
				>
					<X className="size-5" />
				</button>
			</header>

			{/* Imagem */}
			<div className="relative min-h-0 flex-1">
				<AnimatePresence
					initial={false}
					mode="popLayout"
					custom={direction.current}
				>
					<motion.div
						key={index}
						custom={direction.current}
						variants={slide}
						initial="enter"
						animate="center"
						exit="exit"
						transition={{ duration: duration.base, ease: ease.out }}
						drag={total > 1 ? "x" : false}
						dragSnapToOrigin
						dragElastic={0.6}
						onDragEnd={onDragEnd}
						className={cn(
							"absolute inset-0 flex justify-center px-3 sm:px-24",
							isTall
								? "items-start overflow-y-auto overscroll-contain py-2"
								: "items-center py-2",
						)}
					>
						<img
							src={image.src}
							alt={image.alt}
							draggable={false}
							className={cn(
								"select-none rounded-xl shadow-2xl",
								isTall
									? "h-auto w-full max-w-3xl"
									: "max-h-full max-w-full object-contain",
							)}
							style={{ aspectRatio: image.aspectRatio }}
						/>
					</motion.div>
				</AnimatePresence>

				{total > 1 && (
					<>
						<button
							type="button"
							onClick={() => go(-1)}
							aria-label="Imagem anterior"
							className={cn(
								controlClass,
								"absolute top-1/2 left-5 hidden size-12 -translate-y-1/2 sm:grid",
							)}
						>
							<ChevronLeft className="size-6" />
						</button>
						<button
							type="button"
							onClick={() => go(1)}
							aria-label="Próxima imagem"
							className={cn(
								controlClass,
								"absolute top-1/2 right-5 hidden size-12 -translate-y-1/2 sm:grid",
							)}
						>
							<ChevronRight className="size-6" />
						</button>
					</>
				)}
			</div>

			{/* Base: miniaturas (+ controles ao alcance do polegar no mobile) */}
			{total > 1 && (
				<footer className="flex items-center gap-2 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:justify-center sm:px-6 sm:pb-5">
					<button
						type="button"
						onClick={() => go(-1)}
						aria-label="Imagem anterior"
						className={cn(controlClass, "size-12 shrink-0 sm:hidden")}
					>
						<ChevronLeft className="size-6" />
					</button>
					<ul
						ref={thumbsRef}
						aria-label="Miniaturas"
						className="flex min-w-0 flex-1 gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:none] sm:max-w-4xl sm:flex-none"
					>
						{images.map((img) => {
							const active = img.index === index;
							return (
								<li key={img.src} className="shrink-0">
									<button
										type="button"
										data-index={img.index}
										onClick={() => goTo(img.index)}
										aria-label={`Ver imagem ${img.index + 1} de ${total}`}
										aria-current={active ? "true" : undefined}
										className={cn(
											"block h-11 overflow-hidden rounded-lg border-2 transition-[opacity,border-color,transform] duration-200 sm:h-16",
											active
												? "scale-105 border-coral opacity-100"
												: "border-transparent opacity-50 hover:opacity-90",
										)}
										style={{ aspectRatio: Math.max(img.aspectRatio, 0.6) }}
									>
										<img
											src={img.thumb}
											alt=""
											loading="lazy"
											decoding="async"
											className="size-full object-cover object-top"
										/>
									</button>
								</li>
							);
						})}
					</ul>
					<button
						type="button"
						onClick={() => go(1)}
						aria-label="Próxima imagem"
						className={cn(controlClass, "size-12 shrink-0 sm:hidden")}
					>
						<ChevronRight className="size-6" />
					</button>
				</footer>
			)}
		</motion.div>
	);
}

const controlClass =
	"grid size-11 place-items-center rounded-full border-2 border-cream/25 bg-white/10 text-cream transition-colors duration-200 hover:border-coral hover:bg-coral hover:text-white active:scale-95";

const slide = {
	enter: (dir: number) => ({ opacity: 0, x: dir * 60 }),
	center: { opacity: 1, x: 0 },
	exit: (dir: number) => ({ opacity: 0, x: dir * -60 }),
};

function trapFocus(e: KeyboardEvent, root: HTMLElement | null) {
	if (!root) return;
	const focusables = root.querySelectorAll<HTMLElement>(
		'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
	);
	const visible = [...focusables].filter((el) => el.offsetParent !== null);
	const first = visible[0];
	const last = visible[visible.length - 1];
	if (!first || !last) return;
	if (e.shiftKey && document.activeElement === first) {
		e.preventDefault();
		last.focus();
	} else if (!e.shiftKey && document.activeElement === last) {
		e.preventDefault();
		first.focus();
	}
}
