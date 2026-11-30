import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { ContactChannels } from "@/components/contact/contact-channels";
import { RetroProgress, RetroWindow } from "@/components/contact/retro-window";
import { OrganicEdge } from "@/components/layout/organic-edge";
import { Page } from "@/components/layout/page";
import { buttonIconClass, buttonVariants } from "@/components/ui/button";
import { Float, Flower, Squiggle } from "@/components/ui/decorations";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { duration, ease, fadeUp } from "@/config/motion";
import { pageTitle, site } from "@/config/site";
import { areas, profile } from "@/data/profile";

export const Route = createFileRoute("/contato")({
	head: () => ({
		meta: [
			{ title: pageTitle("Contato") },
			{ name: "description", content: profile.contactInvite },
		],
	}),
	component: ContactPage,
});

function ContactPage() {
	const [first, second] = site.motto.split(". ");

	return (
		<>
			<Page>
				{/* Abertura */}
				<section className="@container relative">
					<Float
						className="absolute -top-4 right-[42%] hidden text-pink @4xl:block"
						rotate={20}
					>
						<Flower className="size-12" />
					</Float>

					<div className="grid items-center gap-14 @3xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
						<Reveal immediate>
							<RevealItem>
								<p className="flex items-center gap-3 text-sm font-bold tracking-[0.18em] text-cocoa-soft uppercase">
									<span
										aria-hidden="true"
										className="h-0.5 w-8 rounded-full bg-coral"
									/>
									Contato
								</p>
							</RevealItem>

							<h1 className="mt-5 font-display text-hero">
								{[`${first}.`, second].map((line, i) => (
									<span
										key={line}
										className="block overflow-hidden pb-[0.06em]"
									>
										<motion.span
											className={i ? "block text-coral" : "block"}
											initial={{ y: "105%" }}
											animate={{ y: 0 }}
											transition={{
												duration: duration.slower,
												ease: ease.out,
												delay: 0.1 + i * 0.12,
											}}
										>
											{line}
										</motion.span>
									</span>
								))}
							</h1>
							<Squiggle className="mt-1 w-40 text-pink sm:w-52" />

							<RevealItem>
								<p className="mt-6 max-w-xl text-lead text-cocoa/90">
									{profile.contactInvite}
								</p>
							</RevealItem>
						</Reveal>

						<RetroWindow
							title="contato.exe"
							className="mx-auto w-full max-w-sm @3xl:max-w-none"
						>
							<p className="mt-5 text-center font-display text-sub">
								Me conta a sua ideia!
							</p>
							<p className="mt-1 text-center text-sm text-cocoa-soft">
								Escolha um canal logo abaixo.
							</p>
							<RetroProgress label="Carregando criatividade" />
						</RetroWindow>
					</div>
				</section>

				{/* Canais */}
				<section className="mt-section">
					<Reveal>
						<RevealItem>
							<SectionHeading
								eyebrow="Onde me encontrar"
								title="Escolha por onde falar comigo"
							/>
						</RevealItem>
					</Reveal>
					<div className="mt-10">
						<ContactChannels links={site.social} />
					</div>
				</section>

				{/* Como posso ajudar */}
				<section className="@container mt-section">
					<Reveal className="grid gap-10 @3xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] @3xl:items-center">
						<RevealItem>
							<SectionHeading eyebrow="Serviços" title="Posso te ajudar com">
								<p>
									Seja para uma oportunidade profissional ou um projeto pontual.
								</p>
							</SectionHeading>
							<Link
								to="/projetos"
								className={`${buttonVariants({ size: "lg" })} mt-8`}
							>
								Ver projetos antes
								<ArrowRight className={buttonIconClass} aria-hidden />
							</Link>
						</RevealItem>

						<ol className="grid gap-3 sm:grid-cols-2">
							{areas.map((area, i) => (
								<motion.li
									key={area.title}
									variants={fadeUp}
									className="rounded-card border-2 border-cocoa bg-white/70 p-5"
								>
									<span className="font-display text-xl text-coral">
										{String(i + 1).padStart(2, "0")}
									</span>
									<h3 className="mt-1 font-display text-sub">{area.title}</h3>
									<p className="mt-1.5 text-[0.95rem] leading-snug text-cocoa/80">
										{area.description}
									</p>
								</motion.li>
							))}
						</ol>
					</Reveal>
				</section>
			</Page>

			{/* Encerramento */}
			<div className="mt-section text-cream">
				<OrganicEdge />
				<p className="-mt-px bg-cream px-gutter pt-6 pb-10 text-center text-xs text-cocoa-soft">
					© {new Date().getFullYear()} {site.name} · {site.locations[0]}
				</p>
			</div>
		</>
	);
}
