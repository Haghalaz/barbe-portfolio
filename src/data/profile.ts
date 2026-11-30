/**
 * Conteúdo profissional real da Bárbara (preservado da versão anterior).
 */

export const profile = {
	greeting: "Olá, eu sou a Bárbara!",
	role: "Designer criativa",
	intro:
		"Sou uma profissional da área criativa com experiência em design gráfico, ilustração, edição de vídeos e prototipagem web.",
	purpose:
		"Prezo por trabalhar com propósito, ajudando marcas a construírem uma comunicação visual funcional e original.",
	photo: {
		src: "/barbe.png",
		alt: "Retrato da Bárbara sorrindo, com cabelo cacheado ruivo e óculos de armação dourada",
	},
	contactInvite:
		"Seja para uma oportunidade profissional ou um projeto pontual, estou disponível para conversar. Vamos entender como posso contribuir com a sua equipe ou marca.",
};

export const areas = [
	{
		title: "Design gráfico",
		description: "Identidades visuais, key visuals, diagramação e embalagens.",
	},
	{
		title: "Ilustração",
		description: "Ilustrações autorais, inclusive para estampas têxteis.",
	},
	{
		title: "Edição de vídeos",
		description: "Direção de arte, produção e pós-produção audiovisual.",
	},
	{
		title: "Prototipagem web",
		description: "Websites do wireframe ao layout final.",
	},
];

export type Experience = {
	role: string;
	company?: string;
	period?: string;
	current?: boolean;
	/** Cargo anterior na mesma empresa (promoção). */
	promotedFrom?: string;
	highlights: string[];
};

/** Ordem cronológica reversa (mais recente primeiro). */
export const experience: Experience[] = [
	{
		role: "Designer pleno",
		promotedFrom: "Designer júnior",
		company: "Deepzo Marktech",
		period: "08.24 – atual",
		current: true,
		highlights: [
			"Key visuals para marcas e campanhas do setor pet e agro.",
			"Identidade visual para produtos digitais e mídia off.",
			"Direção de arte e pós-produção audiovisual.",
			"Desenvolvimento estratégico de embalagens.",
		],
	},
	{
		role: "Auxiliar de design",
		company: "Supper TNT",
		period: "07.23 – 03.24",
		highlights: [
			"Desenvolvimento de website do wireframe ao layout final.",
			"Criação de ilustrações para estampas de produtos têxteis.",
			"Diagramação de materiais digitais e impressos.",
			"Produção e pós-produção de vídeos institucionais.",
		],
	},
	{
		role: "Estagiária de marketing",
		company: "Supper TNT",
		period: "07.22 – 07.23",
		highlights: [
			"Desenvolvimento de materiais promocionais, identidades para campanhas e postagens para redes sociais.",
			"Planejamento de marketing e social media, copy e treinamento da equipe.",
			"Auxílio no planejamento e montagem de estandes em feiras como a AB Casa.",
		],
	},
	{
		role: "Freelancer",
		highlights: [
			"Desenvolvimento de identidades visuais e social media para pequenos empreendedores, e pós-produção audiovisual para empresas como Selettra Automação e Robótica e psicólogos volantes.",
		],
	},
];

/** Habilidades derivadas das experiências reais. */
export const skills = [
	"Identidade visual",
	"Key visual",
	"Direção de arte",
	"Social media",
	"Ilustração",
	"Diagramação",
	"Embalagens",
	"Pós-produção audiovisual",
	"Prototipagem web",
	"Planejamento de marketing",
	"Copywriting",
	"Estandes e eventos",
];

/** Doc — o parceiro de criação (detalhe afetivo da seção Sobre mim). */
export const partner = {
	name: "Doc",
	breed: "Cocker Spaniel Inglês",
	label: "Creative Assistant",
	description:
		"Especialista em supervisão de projetos, pausas para carinho e distribuição de pelos pela casa.",
	signature: "Creative Department · Chief Happiness Officer",
	photo: {
		src: "/doc.webp",
		alt: "Doc, Cocker Spaniel Inglês branco com orelhas pretas e manchas pretas, de bandana azul, deitado na grama com a língua de fora",
		width: 762,
		height: 1016,
	},
	/**
	 * TODO: ilustração feita à mão do Doc (traço preto, textura analógica,
	 * no estilo de `public/computer.png`). Quando existir, preencher com
	 * { src: "/doc-illustration.png", alt: "..." } ela aparece como
	 * adesivo sobre a foto.
	 */
	illustration: undefined as { src: string; alt: string } | undefined,
};
