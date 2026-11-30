import { motion } from "motion/react";
import { Float, Paw, Sparkle, Squiggle } from "@/components/ui/decorations";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { duration, ease, spring } from "@/config/motion";
import { partner } from "@/data/profile";

/**
 * "Meu parceiro de criação." encarte editorial com o Doc.
 * Detalhe afetivo: visualmente mais leve que as seções profissionais.
 */
export function CreativePartner() {
	return (
		<section className="@container mt-section">
			<div className="relative rounded-photo bg-cream px-6 py-12 sm:px-10 @3xl:px-14 @3xl:py-16">
				{/* Retícula retrô de fundo */}
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-0 rounded-photo text-cocoa opacity-[0.07] [background-image:radial-gradient(currentColor_1.2px,transparent_1.3px)] [background-size:16px_16px]"
				/>

				<div className="relative grid items-center gap-14 @3xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] @3xl:gap-12">
					<PartnerPhoto />

					<Reveal className="text-center @3xl:text-left">
						<RevealItem>
							<p className="flex items-center justify-center gap-3 text-sm font-bold tracking-[0.18em] text-cocoa-soft uppercase @3xl:justify-start">
								<span
									aria-hidden="true"
									className="h-0.5 w-8 rounded-full bg-coral"
								/>
								Bastidores
							</p>
							<h2 className="mt-4 font-display text-section text-balance">
								Meu parceiro de criação.
							</h2>
						</RevealItem>

						<RevealItem className="mt-5">
							<p className="font-display text-sub text-coral">
								{partner.name}
								<span className="ml-2 font-sans text-base font-semibold text-cocoa-soft">
									· {partner.breed}
								</span>
							</p>
						</RevealItem>

						<RevealItem>
							<p className="mx-auto mt-4 max-w-md text-lead text-cocoa/90 @3xl:mx-0">
								{partner.description}
							</p>
						</RevealItem>

						<RevealItem className="mt-8 flex flex-col items-center gap-5 @3xl:items-start">
							<p className="border-t-2 border-dashed border-cocoa/40 pt-3 text-xs font-bold tracking-[0.16em] text-balance text-cocoa-soft uppercase">
								{partner.signature}
							</p>
							<PawTrail />
						</RevealItem>
					</Reveal>
				</div>
			</div>
		</section>
	);
}

function PartnerPhoto() {
	return (
		<div className="relative mx-auto w-[min(78%,300px)] @3xl:w-full @3xl:max-w-[320px]">
			<motion.figure
				initial={{ opacity: 0, rotate: -8, y: 24 }}
				whileInView={{ opacity: 1, rotate: 3, y: 0 }}
				viewport={{ once: true, margin: "0px 0px -15% 0px" }}
				transition={{ duration: duration.slower, ease: ease.out }}
				whileHover={{ rotate: -1.5, scale: 1.02, transition: spring }}
				className="relative rounded-[1.25rem] border-2 border-cocoa bg-white p-3 pb-4 shadow-retro"
			>
				{/* Fita adesiva */}
				<span
					aria-hidden="true"
					className="absolute -top-3.5 left-1/2 h-7 w-24 -translate-x-1/2 -rotate-3 rounded-sm bg-pink/70"
				/>
				<img
					src={partner.photo.src}
					alt={partner.photo.alt}
					width={partner.photo.width}
					height={partner.photo.height}
					loading="lazy"
					decoding="async"
					className="aspect-[3/4] w-full rounded-xl object-cover"
				/>
				<figcaption className="mt-3 flex items-center justify-center gap-2 font-display text-2xl">
					{partner.name}
					<Sparkle className="size-4 text-coral" />
				</figcaption>

				{/* Espaço para a futura ilustração feita à mão */}
				{partner.illustration && (
					<img
						src={partner.illustration.src}
						alt={partner.illustration.alt}
						loading="lazy"
						className="absolute -right-8 -bottom-8 size-28 rounded-full border-2 border-cocoa bg-white object-contain p-1"
					/>
				)}
			</motion.figure>

			{/* Etiqueta */}
			<motion.span
				initial={{ opacity: 0, scale: 0.6, rotate: 0 }}
				whileInView={{ opacity: 1, scale: 1, rotate: -8 }}
				viewport={{ once: true }}
				transition={{ ...spring, delay: 0.35 }}
				className="absolute top-8 -left-4 rounded-pill border-2 border-cocoa bg-coral px-3.5 py-1.5 text-xs font-bold tracking-wider text-white uppercase shadow-retro-sm @3xl:-left-10"
			>
				{partner.label}
			</motion.span>

			<Float className="absolute -top-6 -right-3 text-coral" rotate={20}>
				<Sparkle className="size-8" />
			</Float>
			<Float
				className="absolute -right-6 bottom-20 hidden text-pink @3xl:block"
				delay={1.2}
				distance={6}
				rotate={-15}
			>
				<Paw className="size-9" />
			</Float>
			<Squiggle className="absolute -bottom-6 -left-6 hidden w-28 -rotate-12 text-pink @3xl:block" />
		</div>
	);
}

/** Rastro de patinhas que aparece em sequência. */
function PawTrail() {
	return (
		<motion.div
			aria-hidden="true"
			className="flex items-end gap-3 text-cocoa/70"
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true }}
			variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
		>
			{[-18, 8, -12, 14].map((r, i) => (
				<motion.span
					key={r}
					variants={{
						hidden: { opacity: 0, scale: 0.4 },
						visible: {
							opacity: 1,
							scale: 1,
							transition: { duration: duration.base },
						},
					}}
					style={{ rotate: r, marginBottom: i % 2 ? 10 : 0 }}
				>
					<Paw className="size-5" />
				</motion.span>
			))}
		</motion.div>
	);
}
