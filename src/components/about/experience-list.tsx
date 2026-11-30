import { motion } from "motion/react";
import { Reveal } from "@/components/ui/reveal";
import { Tag } from "@/components/ui/tag";
import { fadeUp } from "@/config/motion";
import type { Experience } from "@/data/profile";

/** Experiências em formato editorial (linha do tempo, sem grade de cards). */
export function ExperienceList({ items }: { items: Experience[] }) {
	return (
		<Reveal step={0.12}>
			<ol className="border-t-2 border-cocoa">
				{items.map((exp) => (
					<motion.li
						key={`${exp.role}-${exp.company ?? "freelance"}`}
						variants={fadeUp}
						className="group grid gap-4 border-b-2 border-cocoa/20 py-8 md:grid-cols-12 md:gap-8 md:py-10"
					>
						<div className="md:col-span-4">
							<p className="font-display text-2xl text-coral">
								{exp.period ?? "Projetos autônomos"}
							</p>
							{exp.company && (
								<p className="mt-1 font-semibold text-cocoa/80">
									{exp.company}
								</p>
							)}
							{exp.promotedFrom && (
								<p className="mt-1 text-sm text-cocoa-soft">
									Promovida de {exp.promotedFrom}
								</p>
							)}
							{exp.current && (
								<Tag tone="solid" className="mt-3">
									Atual
								</Tag>
							)}
						</div>

						<div className="md:col-span-8">
							<h3 className="font-display text-sub md:text-section">
								{exp.role}
								<span
									aria-hidden
									className="text-coral transition-opacity group-hover:animate-pulse"
								>
									_
								</span>
							</h3>
							<ul className="mt-4 space-y-2.5">
								{exp.highlights.map((h) => (
									<li
										key={h}
										className="flex gap-3 leading-relaxed text-cocoa/85"
									>
										<span
											aria-hidden
											className="mt-2.5 size-1.5 shrink-0 rounded-full bg-coral"
										/>
										{h}
									</li>
								))}
							</ul>
						</div>
					</motion.li>
				))}
			</ol>
		</Reveal>
	);
}
