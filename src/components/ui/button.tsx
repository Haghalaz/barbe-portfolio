import { cva, type VariantProps } from "class-variance-authority";

/**
 * Estilo dos CTAs. Aplicado em <Link>, <a> ou <button> via className,
 * mantendo a semântica correta de cada elemento.
 */
export const buttonVariants = cva(
	"group/btn inline-flex items-center justify-center gap-2 rounded-pill border-2 border-cocoa font-sans font-bold whitespace-nowrap select-none transition-[transform,box-shadow,background-color,color] duration-200 ease-out-soft hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-retro active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
	{
		variants: {
			variant: {
				primary: "bg-coral text-white shadow-retro-sm hover:bg-coral-deep",
				secondary: "bg-white text-cocoa shadow-retro-sm hover:bg-cream",
				ghost:
					"border-transparent bg-transparent text-cocoa hover:border-cocoa hover:bg-white/60",
			},
			size: {
				md: "h-12 px-6 text-base",
				lg: "h-14 px-7 text-lg",
				sm: "h-10 px-4 text-sm",
			},
		},
		defaultVariants: { variant: "primary", size: "md" },
	},
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;

/** Ícone com deslocamento no hover do botão. */
export const buttonIconClass =
	"size-5 transition-transform duration-200 ease-out-soft group-hover/btn:translate-x-1";
