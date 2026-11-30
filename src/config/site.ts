import type { LucideIcon } from "lucide-react";
import { Home, LayoutGrid, Mail, User } from "lucide-react";

export type NavItem = {
	to: "/" | "/projetos" | "/sobre" | "/contato";
	label: string;
	icon: LucideIcon;
};

export const navItems: NavItem[] = [
	{ to: "/", label: "Home", icon: Home },
	{ to: "/projetos", label: "Projetos", icon: LayoutGrid },
	{ to: "/sobre", label: "Sobre mim", icon: User },
	{ to: "/contato", label: "Contato", icon: Mail },
];

export type SocialLink = {
	id: "behance" | "instagram" | "linkedin" | "email" | "phone";
	label: string;
	/**
	 * URL real do perfil. Enquanto estiver vazio o link aparece
	 * marcado como "pendente" na interface.
	 */
	href?: string;
	/** Texto exibido (ex.: @usuario, e-mail ou telefone). */
	display?: string;
	/** Frase curta sobre o que a pessoa encontra no canal. */
	description?: string;
};

/**
 * TODO(Bárbara): e-mail e telefone (ex.: href "mailto:nome@dominio.com",
 * "tel:+55...").
 * E-mail e telefone só são exibidos quando `href` estiver preenchido.
 */
const social: SocialLink[] = [
	{
		id: "behance",
		label: "Behance",
		href: "https://www.behance.net/brbarademarchi1",
		display: "brbarademarchi1",
		description: "Todos os meus cases, completos.",
	},
	{
		id: "instagram",
		label: "Instagram",
		href: "https://www.instagram.com/misty_estudiocriativo/",
		display: "@misty_estudiocriativo",
		description: "Bastidores do Misty, meu estúdio criativo.",
	},
	{
		id: "linkedin",
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/b%C3%A1rbara-demarchi/",
		display: "in/bárbara-demarchi",
		description: "Minha trajetória profissional.",
	},
	{ id: "email", label: "E-mail" },
	{ id: "phone", label: "Telefone" },
];

export const site = {
	name: "Bárbara",
	title: "Design Portfolio",
	statement:
		"Criar com intenção é criar com acessibilidade, sustentabilidade e significado.",
	motto: "Less rush. More wonder.",
	locations: ["Curitiba - Paraná", "São José dos Pinhais - Paraná"],
	social,
};

/** Links sociais principais — sempre visíveis (pendentes, se vazios). */
export const primarySocial = site.social.filter(
	(s) => s.id === "behance" || s.id === "instagram" || s.id === "linkedin",
);

/** Contatos diretos exibidos apenas quando preenchidos. */
export const directContacts = site.social.filter(
	(s) => (s.id === "email" || s.id === "phone") && Boolean(s.href),
);

export function pageTitle(title?: string) {
	return title
		? `${title} · ${site.name} — ${site.title}`
		: `${site.name} · ${site.title}`;
}
