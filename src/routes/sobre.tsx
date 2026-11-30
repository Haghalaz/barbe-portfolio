import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { CreativePartner } from "@/components/about/creative-partner";
import { ExperienceList } from "@/components/about/experience-list";
import { Page } from "@/components/layout/page";
import { buttonIconClass, buttonVariants } from "@/components/ui/button";
import { Float, Flower, Sparkle } from "@/components/ui/decorations";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { duration, ease, fadeUp } from "@/config/motion";
import { pageTitle, site } from "@/config/site";
import { areas, experience, profile, skills } from "@/data/profile";

export const Route = createFileRoute("/sobre")({
	head: () => ({
		meta: [
			{ title: pageTitle("Sobre mim") },
			{ name: "description", content: `${profile.intro} ${profile.purpose}` },
		],
	}),
	component: AboutPage,
});

function AboutPage() {
	return (
		<Page>
			{/* Apresentação */}
			<section className="@container">
				<div className="grid items-center gap-12 @3xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
					<motion.figure
						initial={{ opacity: 0, rotate: 0, scale: 0.95 }}
						animate={{ opacity: 1, rotate: 2, scale: 1 }}
						transition={{ duration: duration.slower, ease: ease.out }}
						className="relative mx-auto w-[min(80%,360px)] @3xl:w-full"
					>
						<div
							aria-hidden
							className="absolute inset-0 -translate-x-4 translate-y-4 -rotate-6 rounded-photo bg-cream"
						/>
						<img
							src={profile.photo.src}
							alt={profile.photo.alt}
							width={580}
							height={580}
							className="relative aspect-square w-full rounded-photo border-2 border-cocoa object-cover"
						/>
						<Float className="absolute -top-5 -left-5 text-coral" rotate={25}>
							<Flower className="size-12" />
						</Float>
						<figcaption className="absolute -right-3 -bottom-4 rotate-[-4deg] rounded-pill border-2 border-cocoa bg-white px-4 py-1.5 text-sm font-bold shadow-retro-sm">
							{site.locations[0]}
						</figcaption>
					</motion.figure>

					<Reveal immediate delay={0.15}>
						<RevealItem>
							<SectionHeading
								as="h1"
								size="page"
								eyebrow="Sobre mim"
								title={
									<>
										Muito prazer,{" "}
										<span className="text-coral">eu sou a Bárbara!</span>
									</>
								}
							/>
						</RevealItem>
						<RevealItem className="mt-6 space-y-4 text-lead text-cocoa/90">
							<p>{profile.intro}</p>
							<p>{profile.purpose}</p>
						</RevealItem>
						<RevealItem className="mt-6">
							<blockquote className="flex gap-3 border-l-4 border-coral pl-4 font-display text-sub">
								<Sparkle className="mt-1 size-5 shrink-0 text-coral" />
								{site.statement}
							</blockquote>
						</RevealItem>
					</Reveal>
				</div>
			</section>

			{/* Áreas de atuação */}
			<section className="mt-section">
				<Reveal>
					<RevealItem>
						<SectionHeading eyebrow="Áreas de atuação" title="Onde eu crio" />
					</RevealItem>
					<ul className="mt-10 grid gap-4 sm:grid-cols-2">
						{areas.map((a, i) => (
							<motion.li
								key={a.title}
								variants={fadeUp}
								className={`rounded-card border-2 border-cocoa p-6 ${
									i % 3 === 0 ? "bg-coral text-white" : "bg-white/60"
								}`}
							>
								<h3 className="font-display text-sub">{a.title}</h3>
								<p className="mt-2 opacity-90">{a.description}</p>
							</motion.li>
						))}
					</ul>
				</Reveal>
			</section>

			{/* Experiência */}
			<section className="mt-section">
				<Reveal>
					<RevealItem className="mb-10">
						<SectionHeading eyebrow="Trajetória" title="Minha experiência" />
					</RevealItem>
				</Reveal>
				<ExperienceList items={experience} />
			</section>

			{/* Habilidades */}
			<section className="mt-section">
				<Reveal>
					<RevealItem>
						<SectionHeading
							eyebrow="Habilidades"
							title="Caixa de ferramentas"
						/>
					</RevealItem>
					<ul className="mt-10 flex flex-wrap gap-3">
						{skills.map((s) => (
							<motion.li
								key={s}
								variants={fadeUp}
								whileHover={{ y: -3, rotate: -2 }}
								className="rounded-pill border-2 border-cocoa bg-white px-5 py-2.5 font-semibold"
							>
								{s}
							</motion.li>
						))}
					</ul>
					<RevealItem className="mt-12">
						<Link to="/projetos" className={buttonVariants({ size: "lg" })}>
							Ver projetos
							<ArrowRight className={buttonIconClass} aria-hidden />
						</Link>
					</RevealItem>
				</Reveal>
			</section>
			<CreativePartner />
		</Page>
	);
}
