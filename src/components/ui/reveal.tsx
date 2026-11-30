import { type HTMLMotionProps, motion } from "motion/react";
import { fadeUp, stagger } from "@/config/motion";

type RevealProps = HTMLMotionProps<"div"> & {
	/** Intervalo entre filhos `RevealItem`. */
	step?: number;
	delay?: number;
	/** Anima ao montar (acima da dobra) em vez de ao entrar na viewport. */
	immediate?: boolean;
};

/** Container que revela seus `RevealItem` progressivamente. */
export function Reveal({
	step = 0.08,
	delay = 0,
	immediate = false,
	...props
}: RevealProps) {
	return (
		<motion.div
			variants={stagger(step, delay)}
			initial="hidden"
			{...(immediate
				? { animate: "visible" }
				: {
						whileInView: "visible",
						viewport: { once: true, margin: "0px 0px -12% 0px" },
					})}
			{...props}
		/>
	);
}

export function RevealItem(props: HTMLMotionProps<"div">) {
	return <motion.div variants={fadeUp} {...props} />;
}
