import { Instagram, Linkedin, Mail, Palette, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { SocialLink } from "@/config/site";
import { cn } from "@/lib/utils";

export const socialIcons = {
	behance: Palette,
	instagram: Instagram,
	linkedin: Linkedin,
	email: Mail,
	phone: Phone,
} as const;

/**
 * Botão social. Sem `href` configurado, renderiza um estado "pendente"
 * claramente identificado em vez de um link falso.
 */
export function SocialButton({
	link,
	className,
}: {
	link: SocialLink;
	className?: string;
}) {
	const Icon = socialIcons[link.id];
	const content = (
		<>
			<Icon className="size-5" aria-hidden />
			<span>{link.label}</span>
		</>
	);

	if (!link.href) {
		return (
			<span
				className={cn(
					buttonVariants({ variant: "secondary", size: "lg" }),
					"pointer-events-none border-dashed opacity-80 shadow-none",
					className,
				)}
				title="Link ainda não configurado"
			>
				{content}
				<span className="rounded-pill bg-sun px-2 py-0.5 text-[10px] tracking-wider uppercase">
					<span className="sr-only">Link </span>pendente
				</span>
			</span>
		);
	}

	const external = link.href.startsWith("http");
	return (
		<a
			href={link.href}
			className={cn(
				buttonVariants({ variant: "secondary", size: "lg" }),
				className,
			)}
			{...(external && { target: "_blank", rel: "noopener noreferrer" })}
		>
			{content}
			{external && <span className="sr-only">(abre em nova aba)</span>}
		</a>
	);
}
