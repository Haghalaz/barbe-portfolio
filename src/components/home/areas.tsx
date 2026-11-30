import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Sparkle } from "@/components/ui/decorations";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { fadeUp } from "@/config/motion";
import { areas } from "@/data/profile";
import { activeCategories, categorySlugs } from "@/data/projects";

/** Áreas de atuação + faixa de especialidades (atalhos para os filtros). */
export function Areas() {
	return (
		<section className="mt-section">
			<Reveal>
				<RevealItem>
					<SectionHeading
						eyebrow="O que eu faço"
						title="Design com propósito, do conceito ao detalhe."
					/>
				</RevealItem>

				<ol className="mt-12 grid gap-x-10 border-t-2 border-cocoa sm:grid-cols-2">
					{areas.map((area, i) => (
						<motion.li
							key={area.title}
							variants={fadeUp}
							className="group flex gap-5 border-b-2 border-cocoa/20 py-6"
						>
							<span className="font-display text-2xl text-coral transition-transform duration-300 group-hover:-rotate-6">
								{String(i + 1).padStart(2, "0")}
							</span>
							<div>
								<h3 className="font-display text-sub">{area.title}</h3>
								<p className="mt-1.5 text-cocoa/80">{area.description}</p>
							</div>
						</motion.li>
					))}
				</ol>
			</Reveal>

			{/* Faixa inclinada — atalhos para os filtros de projetos */}
			<div className="-mx-gutter mt-16 overflow-x-clip py-6">
				<nav
					aria-label="Especialidades"
					className="-mx-4 -rotate-2 border-y-2 border-cocoa bg-coral py-4"
				>
					<ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-gutter">
						{activeCategories.map((c) => (
							<li key={c} className="flex items-center gap-5">
								<Link
									to="/projetos"
									search={{ categoria: categorySlugs[c] }}
									className="font-display text-xl text-white transition-colors hover:text-sun sm:text-2xl"
								>
									{c}
								</Link>
								<Sparkle className="size-4 text-sun" />
							</li>
						))}
					</ul>
				</nav>
			</div>
		</section>
	);
}
