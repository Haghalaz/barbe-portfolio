import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { SocialButton } from "@/components/contact/social-links";
import { OrganicEdge } from "@/components/layout/organic-edge";
import { Float, Flower, Sparkle } from "@/components/ui/decorations";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { duration, ease } from "@/config/motion";
import { directContacts, navItems, primarySocial, site } from "@/config/site";
import { profile } from "@/data/profile";

/** Rodapé creme de encerramento: "Less rush. More wonder." (fora de /contato). */
export function Closing() {
	const [first, second] = site.motto.split(". ");

	return (
		<section className="relative mt-24 text-cream">
			<OrganicEdge />
			<div className="relative -mt-px overflow-hidden bg-cream px-gutter pt-10 pb-16 text-cocoa sm:pb-20">
				<Float
					className="absolute top-6 left-[6%] hidden text-pink sm:block"
					rotate={20}
				>
					<Flower className="size-12 sm:size-16" />
				</Float>
				<Float
					className="absolute right-[8%] bottom-24 text-coral"
					delay={1.5}
					rotate={-25}
				>
					<Sparkle className="size-10 sm:size-14" />
				</Float>

				<Reveal className="relative mx-auto flex max-w-content flex-col items-center text-center">
					<RevealItem>
						<p className="text-sm font-bold tracking-[0.18em] text-cocoa-soft uppercase">
							Obrigada pela sua atenção
						</p>
					</RevealItem>

					<h2 className="mt-5 font-display text-page text-cocoa">
						<span className="block overflow-hidden pb-[0.06em]">
							<motion.span
								className="block"
								initial={{ y: "105%" }}
								whileInView={{ y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: duration.slower, ease: ease.out }}
							>
								{first}.
							</motion.span>
						</span>
						<span className="block overflow-hidden pb-[0.06em]">
							<motion.span
								className="block text-coral"
								initial={{ y: "105%" }}
								whileInView={{ y: 0 }}
								viewport={{ once: true }}
								transition={{
									duration: duration.slower,
									ease: ease.out,
									delay: 0.12,
								}}
							>
								{second}
							</motion.span>
						</span>
					</h2>

					<RevealItem>
						<p className="mt-6 max-w-xl text-lead text-cocoa/85">
							{profile.contactInvite}
						</p>
					</RevealItem>

					<RevealItem className="mt-9 flex flex-wrap justify-center gap-4">
						{[...primarySocial, ...directContacts].map((link) => (
							<SocialButton key={link.id} link={link} />
						))}
					</RevealItem>

					<RevealItem>
						<nav aria-label="Rodapé" className="mt-12">
							<ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold">
								{navItems.map(({ to, label }) => (
									<li key={to}>
										<Link
											to={to}
											className="underline decoration-2 decoration-coral/0 underline-offset-4 transition-colors hover:decoration-coral"
										>
											{label}
										</Link>
									</li>
								))}
							</ul>
						</nav>
					</RevealItem>
				</Reveal>

				<p className="relative mt-14 text-center text-xs text-cocoa-soft">
					© {new Date().getFullYear()} {site.name} · {site.locations[0]}
				</p>
			</div>
		</section>
	);
}
