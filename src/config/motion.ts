import type { Transition, Variants } from "motion/react";

/** Tokens de animação — durações entre 200ms e 700ms. */
export const duration = {
	fast: 0.2,
	base: 0.35,
	slow: 0.55,
	slower: 0.7,
} as const;

export const ease = {
	out: [0.22, 1, 0.36, 1],
	inOut: [0.65, 0, 0.35, 1],
} as const;

export const spring: Transition = {
	type: "spring",
	stiffness: 420,
	damping: 32,
};

export const fadeUp: Variants = {
	hidden: { opacity: 0, y: 24 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: duration.slow, ease: ease.out },
	},
};

export const stagger = (step = 0.08, delay = 0): Variants => ({
	hidden: {},
	visible: { transition: { staggerChildren: step, delayChildren: delay } },
});

export const pageTransition: Variants = {
	initial: { opacity: 0, y: 16 },
	enter: {
		opacity: 1,
		y: 0,
		transition: { duration: duration.slow, ease: ease.out },
	},
};
