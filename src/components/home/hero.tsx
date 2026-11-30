import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { useId } from "react";
import { buttonIconClass, buttonVariants } from "@/components/ui/button";
import { Float, Flower, Sparkle, Squiggle } from "@/components/ui/decorations";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { duration, ease } from "@/config/motion";
import { profile } from "@/data/profile";

const headline = [
	{ text: "Olá," },
	{ text: "eu" },
	{ text: "sou" },
	{ text: "a" },
	{ text: "Bárbara!", accent: true },
];

export function Hero() {
	return (
		<section className="@container relative">
			<div className="grid items-center gap-12 @3xl:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] @3xl:gap-10">
				<div className="relative order-2 @3xl:order-1">
					<motion.p
						initial={{ opacity: 0, x: -12 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: duration.base, ease: ease.out }}
						className="inline-flex items-center gap-2 rounded-pill border-2 border-cocoa bg-white px-4 py-1.5 text-sm font-bold"
					>
						<span className="relative flex size-2.5">
							<span className="absolute inline-flex size-full animate-ping rounded-full bg-coral opacity-60 motion-reduce:hidden" />
							<span className="relative inline-flex size-2.5 rounded-full bg-coral" />
						</span>
						{profile.role}
					</motion.p>

					<h1 className="mt-6 font-display text-hero text-cocoa">
						{headline.map((word, i) => (
							<span
								key={word.text}
								className="inline-block overflow-hidden pb-[0.08em] align-bottom"
							>
								<motion.span
									className={
										word.accent
											? "relative inline-block text-coral"
											: "inline-block"
									}
									initial={{ y: "110%", rotate: 4 }}
									animate={{ y: 0, rotate: 0 }}
									transition={{
										duration: duration.slower,
										ease: ease.out,
										delay: 0.15 + i * 0.07,
									}}
								>
									{word.text}
								</motion.span>
								{i < headline.length - 1 && " "}
							</span>
						))}
					</h1>
					<Squiggle className="mt-1 w-40 text-pink sm:w-52" />

					<Reveal immediate delay={0.6} className="mt-8 space-y-5">
						<RevealItem>
							<p className="max-w-xl text-lead text-cocoa/90">
								{profile.intro} {profile.purpose}
							</p>
						</RevealItem>
						<RevealItem className="flex flex-wrap gap-4 pt-2">
							<Link to="/projetos" className={buttonVariants({ size: "lg" })}>
								Explorar projetos
								<ArrowRight className={buttonIconClass} aria-hidden />
							</Link>
							<Link
								to="/contato"
								className={buttonVariants({ variant: "secondary", size: "lg" })}
							>
								<MessageCircle className="size-5" aria-hidden />
								Vamos conversar
							</Link>
						</RevealItem>
					</Reveal>
				</div>

				<HeroPortrait />
			</div>
		</section>
	);
}

function HeroPortrait() {
	const sealPathId = useId();
	return (
		<motion.div
			initial={{ opacity: 0, scale: 0.92, rotate: -6 }}
			animate={{ opacity: 1, scale: 1, rotate: -3 }}
			transition={{ duration: duration.slower, ease: ease.out, delay: 0.1 }}
			className="relative order-1 mx-auto w-[min(78%,340px)] @3xl:order-2 @3xl:w-full @3xl:max-w-[380px]"
		>
			{/* Bloco de cor atrás da foto */}
			<div
				aria-hidden="true"
				className="absolute inset-0 translate-x-4 translate-y-4 rotate-6 rounded-photo bg-brand-gradient"
			/>
			<img
				src={profile.photo.src}
				alt={profile.photo.alt}
				width={580}
				height={580}
				fetchPriority="high"
				className="relative aspect-square w-full rounded-photo border-2 border-cocoa object-cover"
			/>

			{/* Selo giratório */}
			<div className="absolute -bottom-8 -left-8 size-28 sm:size-32">
				<motion.svg
					viewBox="0 0 120 120"
					aria-hidden="true"
					className="size-full"
					animate={{ rotate: 360 }}
					transition={{
						duration: 24,
						ease: "linear",
						repeat: Number.POSITIVE_INFINITY,
					}}
				>
					<circle
						cx="60"
						cy="60"
						r="58"
						className="fill-sun stroke-cocoa"
						strokeWidth="2.5"
					/>
					<defs>
						<path
							id={sealPathId}
							d="M60 60m-42 0a42 42 0 1 1 84 0a42 42 0 1 1-84 0"
						/>
					</defs>
					<text className="fill-cocoa font-sans text-[11px] font-bold tracking-[0.14em] uppercase">
						<textPath href={`#${sealPathId}`}>
							Less rush ✦ More wonder ✦
						</textPath>
					</text>
				</motion.svg>
				<Sparkle className="absolute inset-0 m-auto size-8 text-coral" />
			</div>

			<Float className="absolute -top-6 -right-4 text-coral" rotate={30}>
				<Flower className="size-14 sm:size-16" />
			</Float>
			<Float
				className="absolute top-1/3 -right-8 text-white"
				delay={2}
				distance={6}
			>
				<Sparkle className="size-7" />
			</Float>
		</motion.div>
	);
}
