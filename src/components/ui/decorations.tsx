import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type DecoProps = { className?: string };

/** Estrela de 4 pontas — brilho retrô. */
export function Sparkle({ className }: DecoProps) {
	return (
		<svg
			viewBox="0 0 40 40"
			aria-hidden="true"
			className={cn("fill-current", className)}
		>
			<path d="M20 0c1.6 10.6 4.4 15.5 20 20-15.6 4.5-18.4 9.4-20 20-1.6-10.6-4.4-15.5-20-20C15.6 15.5 18.4 10.6 20 0Z" />
		</svg>
	);
}

/** Linha desenhada à mão. */
export function Squiggle({ className }: DecoProps) {
	return (
		<svg
			viewBox="0 0 160 24"
			aria-hidden="true"
			fill="none"
			className={cn("stroke-current", className)}
		>
			<path
				d="M2 14c12-12 22-12 30 0s20 12 30 0 20-12 30 0 20 12 30 0 18-12 36-2"
				strokeWidth="4"
				strokeLinecap="round"
			/>
		</svg>
	);
}

/** Asterisco/flor — 8 pétalas arredondadas. */
export function Flower({ className }: DecoProps) {
	return (
		<svg
			viewBox="0 0 100 100"
			aria-hidden="true"
			className={cn("fill-current", className)}
		>
			{[0, 45, 90, 135].map((r) => (
				<rect
					key={r}
					x="40"
					y="4"
					width="20"
					height="92"
					rx="10"
					transform={`rotate(${r} 50 50)`}
				/>
			))}
		</svg>
	);
}

/** Flutuação lenta e discreta (desativada com reduced motion). */
export function Float({
	children,
	className,
	delay = 0,
	distance = 8,
	rotate = 0,
}: {
	children: React.ReactNode;
	className?: string;
	delay?: number;
	distance?: number;
	rotate?: number;
}) {
	const reduce = useReducedMotion();
	return (
		<motion.div
			aria-hidden="true"
			className={cn("pointer-events-none", className)}
			animate={
				reduce ? undefined : { y: [0, -distance, 0], rotate: [0, rotate, 0] }
			}
			transition={{
				duration: 6,
				ease: "easeInOut",
				repeat: Number.POSITIVE_INFINITY,
				delay,
			}}
		>
			{children}
		</motion.div>
	);
}

/** Patinha — almofada principal + 4 dedos. */
export function Paw({ className }: DecoProps) {
	return (
		<svg
			viewBox="0 0 40 40"
			aria-hidden="true"
			className={cn("fill-current", className)}
		>
			<path d="M20 20c5.5 0 11 6.2 11 11 0 3.6-3 5-6 5-2.2 0-3.3-1-5-1s-2.8 1-5 1c-3 0-6-1.4-6-5 0-4.8 5.5-11 11-11Z" />
			<ellipse
				cx="7.5"
				cy="17"
				rx="3.6"
				ry="4.6"
				transform="rotate(-20 7.5 17)"
			/>
			<ellipse
				cx="14.5"
				cy="8.5"
				rx="3.8"
				ry="5"
				transform="rotate(-8 14.5 8.5)"
			/>
			<ellipse
				cx="25.5"
				cy="8.5"
				rx="3.8"
				ry="5"
				transform="rotate(8 25.5 8.5)"
			/>
			<ellipse
				cx="32.5"
				cy="17"
				rx="3.6"
				ry="4.6"
				transform="rotate(20 32.5 17)"
			/>
		</svg>
	);
}
