import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { fadeUp, stagger } from "@/config/motion";
import type { SocialLink } from "@/config/site";
import { cn } from "@/lib/utils";
import { socialIcons } from "./social-links";

/** Cores dos cartões, em ordem. */
const tones = [
	"bg-cocoa text-cream [--accent:var(--color-sun)]",
	"bg-brand-gradient text-white [--accent:var(--color-sun)]",
	"bg-white text-cocoa [--accent:var(--color-coral)]",
	"bg-pink text-cocoa [--accent:var(--color-cocoa)]",
	"bg-sun-deep text-cocoa [--accent:var(--color-coral)]",
];

/** Canais de contato em cartões grandes (só os que têm link). */
export function ContactChannels({ links }: { links: SocialLink[] }) {
	const active = links.filter((l) => l.href);

	return (
		<motion.ul
			variants={stagger(0.1)}
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true, margin: "0px 0px -10% 0px" }}
			className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
		>
			{active.map((link, i) => {
				const Icon = socialIcons[link.id];
				const external = link.href?.startsWith("http");
				return (
					<motion.li
						key={link.id}
						variants={fadeUp}
						whileHover={{ y: -6, rotate: i % 2 ? 1.5 : -1.5 }}
						transition={{ type: "spring", stiffness: 300, damping: 20 }}
					>
						<a
							href={link.href}
							{...(external && {
								target: "_blank",
								rel: "noopener noreferrer",
							})}
							className={cn(
								"group relative flex h-full min-h-56 flex-col rounded-card border-2 border-cocoa p-6 shadow-retro transition-shadow duration-300 hover:shadow-retro-lg focus-visible:outline-offset-4",
								tones[i % tones.length],
							)}
						>
							<span className="flex items-start justify-between">
								<span className="grid size-14 place-items-center rounded-2xl border-2 border-current bg-white/10">
									<Icon className="size-7" aria-hidden />
								</span>
								<ArrowUpRight
									className="size-7 text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
									aria-hidden
								/>
							</span>

							<span className="mt-auto pt-10">
								<span className="block font-display text-section leading-none">
									{link.label}
								</span>
								{link.display && (
									<span className="mt-2 block truncate font-semibold text-[var(--accent)]">
										{link.display}
									</span>
								)}
								{link.description && (
									<span className="mt-2 block text-[0.95rem] leading-snug opacity-85">
										{link.description}
									</span>
								)}
							</span>
							{external && <span className="sr-only">(abre em nova aba)</span>}
						</a>
					</motion.li>
				);
			})}
		</motion.ul>
	);
}
