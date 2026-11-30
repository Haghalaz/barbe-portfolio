/**
 * Fonte única dos projetos do portfólio.
 *
 * Conteúdo importado do Behance da Bárbara
 * (https://www.behance.net/brbarademarchi1): títulos, textos, tags,
 * ferramentas, capas, imagens e vídeos. O ano é o de publicação no Behance.
 *
 * Imagens: ficam em `public/projects/<slug>/`, em WebP otimizado:
 * - `cover.webp` — capa (808px de largura);
 * - `NN.webp` — imagem da galeria (até 1400px);
 * - `NN-sm.webp` — miniatura (640px), usada na grade e no lightbox.
 * Nos dados, cada imagem é referenciada só pelo nome (`"01"`, `"02"`...).
 *
 * Galerias: cada projeto tem grupos (etapas) de imagens, na ordem original
 * do Behance. Cada imagem guarda a proporção real (largura / altura), para
 * a grade nunca cortar o trabalho. Legendas só usam textos presentes nas
 * próprias peças ou nas descrições da Bárbara.
 */

export const categories = [
	"Branding",
	"Social Media",
	"Publicidade",
	"Ilustração",
	"Editorial",
	"Audiovisual",
	"Packaging",
	"UI/UX",
] as const;

export type Category = (typeof categories)[number];

export const categorySlugs: Record<Category, string> = {
	Branding: "branding",
	"Social Media": "social-media",
	Publicidade: "publicidade",
	Ilustração: "ilustracao",
	Editorial: "editorial",
	Audiovisual: "audiovisual",
	Packaging: "packaging",
	"UI/UX": "ui-ux",
};

export type ProjectAccent = "coral" | "pink" | "cream" | "cocoa" | "sun";

export type GalleryImage = {
	src: string;
	/** Texto alternativo; quando ausente, é gerado a partir do projeto/grupo. */
	alt?: string;
	caption?: string;
	/** Largura ÷ altura da imagem original. */
	aspectRatio: number;
	/** Ganha destaque (linha própria, maior) na grade. */
	featured?: boolean;
};

export type GalleryGroup = {
	/** Etapa/categoria das imagens. Sem título, o grupo aparece sem cabeçalho. */
	title?: string;
	images: GalleryImage[];
};

export type ProjectOverview = {
	context?: string[];
	goal?: string[];
	challenge?: string[];
	solution?: string[];
};

export type Project = {
	slug: string;
	title: string;
	client?: string;
	year: number;
	categories: Category[];
	summary: string;
	/** Participação da Bárbara no projeto. */
	role: string[];
	overview: ProjectOverview;
	credits?: string[];
	/** Informações complementares. */
	notes?: string[];
	tags: string[];
	tools: string[];
	/** Cor de fundo enquanto as imagens carregam. */
	accent: ProjectAccent;
	cover: string;
	gallery: GalleryGroup[];
	/** URLs de embed (player de vídeo do Behance/Adobe). */
	videos?: string[];
	behanceUrl: string;
	featured?: boolean;
};

const video = (id: string) =>
	`https://www-ccv.adobe.io/v1/player/ccv/${id}/embed?api_key=behance1&bgcolor=%23191919`;
const behance = (path: string) => `https://www.behance.net/gallery/${path}`;

/** Imagem da galeria pelo nome do arquivo em `public/projects/<slug>/`. */
function img(
	name: string,
	aspectRatio: number,
	extra: Omit<GalleryImage, "src" | "aspectRatio"> = {},
): GalleryImage {
	return { src: name, aspectRatio, ...extra };
}

const group = (title: string | undefined, ...images: GalleryImage[]) => ({
	title,
	images,
});

const projectData: Omit<Project, "cover">[] = [
	{
		slug: "relatorio-tecnico-netrin",
		title: "Design estratégico para relatório técnico",
		client: "Netrin · estudo conceitual",
		year: 2026,
		categories: ["Editorial"],
		summary:
			"Exploração conceitual de estratégia de design aplicada a um relatório técnico.",
		role: ["Estratégia de comunicação", "Key visual", "Design do relatório"],
		overview: {
			context: [
				"Exploração conceitual de estratégia de design aplicada a um cenário real. Projeto sem vínculo oficial com a marca.",
			],
		},
		tags: ["Relatório técnico", "Compliance", "Estratégia", "Comunicação"],
		tools: ["Adobe Photoshop", "Figma"],
		accent: "cocoa",
		gallery: [
			group(
				"Key visual",
				img("01", 1.777),
				img("02", 1.777, { featured: true }),
			),
			group(
				"Estratégia e conceito",
				img("03", 1.777),
				img("04", 1.777, {
					caption: "Estratégia de comunicação",
				}),
				img("05", 1.777, {
					caption: "Key visual: conceito",
				}),
				img("06", 1.777, {
					caption: "Key visual: escolhas visuais",
				}),
			),
			group(
				"Relatório",
				img("07", 1.777, {
					caption: "Report: estrutura e leitura",
				}),
				img("08", 1.777),
			),
		],
		videos: [video("3dNdctjghay")],
		behanceUrl: behance(
			"246981719/Design-estratgico-para-relatorio-tcnico-(Netrin)",
		),
	},
	{
		slug: "campanha-vetfamily",
		title: "Design multiplataforma para campanha",
		client: "Deepzo · VetFamily",
		year: 2025,
		categories: ["Publicidade", "UI/UX", "Social Media"],
		summary:
			"Direção de arte e key visual da campanha VetFamily, desdobrado em landing page, e-book, folder, flyer e redes sociais.",
		role: [
			"Direção de arte",
			"Key visual",
			"Landing page, e-book, folder, flyer e redes sociais",
		],
		overview: {
			context: [
				"Com base no briefing da equipe de criação e marketing da Deepzo, atuei na Direção de Arte e desenvolvi o Key Visual, que guiou toda a comunicação da campanha. Este visual foi aplicado em vários materiais que produzi: Landing Page, E-book, Folder, Flyer e Mídias para Redes Sociais.",
			],
			solution: [
				"Você pode observar como elementos principais o animal em destaque e a chamada da campanha, que traz também elementos presentes na comunicação visual ligada a gatos. Os elementos redondos são presentes na comunicação institucional da empresa, assim como os círculos e conexões, localizados na parte inferior direita do KV. Foi aproveitado o elemento redondo para desenhar um novelo de lã.",
				"Na imagem, o gato interage com as representações principais dos motivos das campanhas nacionais da VetFamily. Em ordem: a conexão do médico-veterinário, do responsável pelo pet, a VetFamily e a indústria farmacêutica.",
			],
		},
		notes: [
			"E-book para tutores de gatos e interessados, recheado de informações, desenvolvido pela equipe de criação Deepzo.",
			"Folder impresso para ser entregue em clínicas veterinárias, com informações resumidas.",
		],
		credits: ["Briefing: equipe de criação e marketing da Deepzo"],
		tags: ["Key visual", "Direção de arte", "Landing page", "Impressos"],
		tools: ["Adobe Illustrator", "Adobe Photoshop", "Figma", "WordPress"],
		accent: "coral",
		gallery: [
			group(
				"Key visual",
				img("01", 1.754, {
					featured: true,
					caption: "Key visual",
				}),
			),
			group(
				"Digital",
				img("02", 1.499, {
					caption: "Landing page",
				}),
				img("03", 1.857, {
					caption: "Landing page",
				}),
			),
			group(
				"Impressos",
				img("04", 1.587, { caption: "E-book" }),
				img("05", 1.538, { caption: "Folder" }),
				img("06", 1.373, {
					caption: "Folder",
				}),
				img("07", 1.374, {
					caption: "Flyer",
				}),
			),
		],
		behanceUrl: behance("238182193/Design-Multiplataforma-(campanha)"),
		featured: true,
	},
	{
		slug: "eventos-vet-inno",
		title: "Design 360º para eventos",
		client: "Deepzo · VET.INNO",
		year: 2025,
		categories: ["Branding", "Audiovisual"],
		summary:
			"Branding, sinalização e vídeo institucional para a inauguração de um laboratório pet.",
		role: [
			"Peças de sinalização: totem e display de mesa",
			"Captação e pós-produção do vídeo institucional",
		],
		overview: {
			context: [
				"Para o evento de inauguração da VET.INNO, um laboratório pet, a proposta era o desenvolvimento de algumas peças de sinalização, para reforçar a marca e gerar identificação dentro do evento.",
			],
			goal: [
				"As peças eram um totem, um display de mesa contendo três faces, e a captação e pós-produção de um vídeo que apresentasse o local de atendimento e os processos dentro do lab.",
			],
			challenge: [
				"O balanço de uma marca que trabalha com a mensagem de segurança e conforto dos pacientes, e muita qualidade, mas também traz uma identificação mais jovial.",
			],
			solution: [
				"Foram escolhidas imagens de pets em laboratórios, durante a coleta, para representar a realidade de que a coleta é feita de forma cuidadosa e com muita qualidade, com os animais tranquilos; mensagens que são slogans da marca e que geram impacto; e fotos que gerassem uma reação positiva dos presentes, de forma mais descontraída e divertida.",
			],
		},
		credits: [
			"Captação feita no local com a equipe de criação da Deepzo, que direcionou e aprovou todos os materiais do evento",
		],
		notes: ["Edição do vídeo feita no Premiere Pro."],
		tags: ["Sinalização", "Totem", "Display de mesa", "Vídeo institucional"],
		tools: ["Adobe Illustrator", "Adobe Premiere Pro"],
		accent: "pink",
		gallery: [
			group(
				"No evento",
				img("01", 1.499, { featured: true }),
				img("02", 1.499),
				img("03", 1.499),
			),
			group("Gabaritos das peças", img("04", 0.77), img("05", 1.703)),
		],
		videos: [video("39FgqiM56Xo")],
		behanceUrl: behance(
			"238179263/Design-360-para-Eventos-(Branding-e-Sinalizacao)",
		),
	},
	{
		slug: "misty-estudio-criativo",
		title: "Misty Estúdio Criativo",
		client: "Projeto próprio",
		year: 2024,
		categories: ["Branding"],
		summary:
			"Identidade visual do meu próprio estúdio criativo, de comunicação visual e arte digital.",
		role: ["Logotipo", "Cores e tipografia", "Elementos visuais da marca"],
		// Textos da Bárbara no post de lançamento da marca no Instagram do estúdio
		// (https://www.instagram.com/p/C-BJREBP9Ry/, 29/07/2024).
		overview: {
			context: [
				"O Misty é o meu estúdio criativo. Ele vem sendo construído há alguns anos e oferece serviços de comunicação visual e arte digital e, hoje, também de programação e tecnologia.",
				"Com esta identidade, o estúdio passou a ter oficialmente a sua carinha.",
			],
			solution: [
				"Aqui você acompanha um pouquinho do processo de criação do novo logotipo, da escolha de cores, da tipografia e de outros elementos agregados que escolhi para mostrar a verdade sobre o que é o Misty.",
			],
		},
		tags: ["Identidade visual", "Retrô", "Estúdio criativo", "Arte digital"],
		tools: ["Adobe Illustrator", "Adobe Photoshop"],
		accent: "cocoa",
		gallery: [
			group(
				"Identidade visual",
				img("01", 1.953, {
					featured: true,
					caption: "Logotipo",
				}),
				img("02", 1.953),
				img("03", 1.953),
			),
			group(
				"Conceito visual",
				img("04", 1.953),
				img("05", 1.953),
				img("06", 1.953),
				img("07", 1.944),
			),
			group(
				"Aplicações",
				img("08", 1.333),
				img("09", 1.802),
				img("10", 1.501),
				img("11", 1.953),
			),
		],
		behanceUrl: behance("204369827/Misty-Estudio-Criativo-Identidade-Visual"),
		featured: true,
	},
	{
		slug: "maria-dolores-mini-catalogo",
		title: "Maria Dolores · mini catálogo",
		client: "Maria Dolores · estudo",
		year: 2024,
		categories: ["Editorial"],
		summary:
			"Estudo de mini catálogo para uma marca de joias, com os produtos como protagonistas de cada página.",
		role: ["Design editorial", "Tratamento de imagens"],
		overview: {
			context: [
				"Este foi um estudo feito para a marca de joias Maria Dolores.",
			],
			goal: [
				"Eu quis evidenciar os produtos de forma que a composição imitasse uma sensação de paixão, de se apaixonar, no qual o objeto de desejo fica em evidência total, sendo protagonista de cada página.",
			],
			solution: [
				"Sobre a tipografia, foram escolhidas as fontes Burgie, por se relacionar visualmente com os produtos, principalmente pelas curvas bem expressivas e elegantes. E Colombia, que se parece com as fontes já usadas pela marca, é legível, sem serifas, elegante e minimalista.",
				"A ambientação dos objetos fica em desfoque, trazendo a atenção para o centro. Fiz também pequenos ajustes nas fotos dos produtos para retirar o fundo e harmonizar as cores.",
			],
		},
		notes: ["Tipografias: Burgie e Colombia."],
		tags: ["Design editorial", "Catálogo", "Joias", "Tipografia"],
		tools: ["Adobe Photoshop", "Figma"],
		accent: "cream",
		gallery: [
			group(
				"Páginas do catálogo",
				img("01", 0.704, { caption: "Capa" }),
				img("02", 0.704),
				img("03", 0.704),
				img("04", 0.704),
				img("05", 0.704),
				img("06", 0.704),
			),
		],
		behanceUrl: behance("203911439/Maria-Dolores-Mini-Catalogo-Estudo"),
	},
	{
		slug: "uniagro-peca-publicitaria",
		title: "Uniagro · peça publicitária",
		client: "Uniagro · Desafio Primeira Classe (estudo)",
		year: 2024,
		categories: ["Publicidade"],
		summary:
			"Estudo de manipulação de imagem que vende nostalgia: a memória afetiva do macarrão feito à mão.",
		role: ["Manipulação de imagem", "Key visual"],
		overview: {
			context: [
				"Estudo de manipulação de imagem para o Desafio Primeira Classe, do Lucas Rosa. Estas foram as alternativas resultantes do estudo a partir das fotografias do produto da Uniagro.",
			],
			solution: [
				"Muito mais do que apenas a representação do produto, aqui temos representada uma sensação de memória afetiva deliciosa. Todo mundo sabe que tudo fica mais especial feito à mão, e quando combinamos macarrão caseiro e o molho, preparado essencialmente com este produto, causam uma sensação deliciosa, que remete à mesa de casa, cheia de ingredientes e utensílios, ao preparo com carinho e ao sabor de um macarrão com molho.",
				"Nessas peças não se vende molho de tomate, se vende nostalgia.",
			],
		},
		credits: [
			"Fotografias do produto: Mariana Werner",
			"Desafio Primeira Classe — Lucas Rosa",
		],
		notes: [
			"Foram usadas imagens de bancos de imagens gratuitos e imagens geradas a partir de inteligência artificial.",
		],
		tags: ["Key visual", "Manipulação de imagem", "Arte digital"],
		tools: ["Adobe Photoshop"],
		accent: "coral",
		gallery: [
			group(
				"Alternativas e processo",
				img("01", 1, { featured: true }),
				img("02", 1),
				img("03", 0.8),
				img("04", 1),
				img("05", 1),
				img("06", 1),
				img("07", 1),
				img("08", 0.8),
				img("09", 1),
				img("10", 1),
				img("11", 1),
			),
		],
		behanceUrl: behance(
			"203758407/Uniagro-Peca-Publicitaria-(Desafio-Lucas-Rosa)",
		),
	},
	{
		slug: "keep-cooler-peca-publicitaria",
		title: "Keep Cooler · peça publicitária",
		client: "Keep Cooler · estudo",
		year: 2024,
		categories: ["Publicidade"],
		summary:
			"Manipulação de imagem que transforma refrescância em cenário imersivo.",
		role: ["Manipulação de imagem"],
		overview: {
			context: [
				"Este é um estudo de manipulação de imagem que fiz a partir de uma das minhas bebidas favoritas: a Keep Cooler, produzida pela Vinícola Aurora.",
			],
			goal: [
				"Esta peça de publicidade procura trazer a sensação maravilhosa de refrescância e o docinho inesquecível do produto, e produzir uma imersão do usuário dentro do cenário representado. Fazer sentir vontade de consumir o produto, pela sensação que ele te traz.",
			],
		},
		tags: ["Key visual", "Manipulação de imagem", "Product styling"],
		tools: ["Adobe Photoshop"],
		accent: "pink",
		gallery: [
			group("Peça final", img("01", 1, { featured: true })),
			group(
				"Imagens usadas na composição",
				img("02", 0.667),
				img("03", 1.584),
				img("04", 0.667),
				img("05", 1),
			),
		],
		behanceUrl: behance("203756891/Keep-Cooler-Peca-Publicitaria-(estudo)"),
	},
	{
		slug: "ilustracao-livro-infantil",
		title: "Ilustração para livro infantil",
		client: "Projeto pessoal",
		year: 2024,
		categories: ["Ilustração"],
		summary: "Ilustrações digitais autorais para um livro infantil.",
		role: ["Ilustração digital"],
		overview: {},
		tags: ["Ilustração digital", "Cartoon", "Pintura digital"],
		tools: ["Adobe Illustrator", "Adobe Photoshop"],
		accent: "sun",
		gallery: [group("Ilustrações", img("01", 1), img("02", 1), img("03", 1))],
		behanceUrl: behance(
			"202808763/Ilustracao-para-livro-infantil-(Projeto-Pessoal)",
		),
	},
	{
		slug: "cartao-flyer-confeiteira",
		title: "Cartão de visita e flyer · confeiteira",
		year: 2024,
		categories: ["Ilustração", "Branding"],
		summary:
			"Cartão de visita e flyer para uma confeiteira, com ilustrações de cupcakes feitas para o projeto.",
		role: ["Design gráfico", "Ilustração"],
		overview: {
			context: [
				"Cartão de visita e flyer para confeitaria, com modelos de ilustração de cupcakes desenvolvidos para o projeto.",
			],
		},
		tags: ["Cartão de visita", "Flyer", "Ilustração", "Confeitaria"],
		tools: ["Adobe Illustrator", "Adobe Photoshop"],
		accent: "pink",
		gallery: [
			group("Cartão e flyer", img("01", 1), img("02", 1)),
			group("Ilustrações de cupcakes", img("03", 1), img("04", 0.685)),
		],
		behanceUrl: behance("202523959/Cartao-de-Visita-e-Flyer-Confeiteira"),
	},
	{
		slug: "anny-coelho-studio",
		title: "Anny Coelho Studio",
		client: "Anny Coelho Studio",
		year: 2024,
		categories: ["Branding", "Social Media"],
		summary: "Identidade visual e materiais para redes sociais.",
		role: ["Identidade visual", "Social media"],
		overview: {},
		tags: ["Identidade visual", "Logotipo", "Instagram Stories"],
		tools: ["Adobe Illustrator"],
		accent: "cream",
		// Prancha única do Behance dividida nas suas 4 seções (recortes da versão 2980px).
		gallery: [
			group(
				"Identidade visual",
				img("01", 1.284, { featured: true, caption: "ID visual" }),
				img("02", 1.943, { caption: "Ficha de anamnese e tipografia" }),
				img("03", 3.16, { caption: "Paleta de cores" }),
			),
			group("Redes sociais", img("04", 1.403, { caption: "Redes sociais" })),
		],
		behanceUrl: behance(
			"201447107/Identidade-Visual-e-Redes-Sociais-Anny-Coelho-Studio",
		),
	},
	{
		slug: "maira-camila-lash-design",
		title: "Maira Camila · Lash Design",
		client: "Maira Camila Lash Design",
		year: 2024,
		categories: ["Branding", "Social Media"],
		summary: "Identidade visual e posts para uma lash designer.",
		role: ["Identidade visual", "Paleta e tipografia", "Social media"],
		// Textos escritos pela Bárbara na própria prancha do projeto.
		overview: {
			goal: [
				"A proposta aqui é a identidade trazer a estética forte na área, mas com o toque especial.",
			],
			solution: [
				"Traços delicados e marcantes, paleta de cores que refletem o charme, a feminilidade e o carinho presentes no atendimento da profissional.",
				"Tipografia escolhida para trazer uma ideia de reconhecimento relacionado ao nicho de clientes.",
			],
		},
		notes: [
			"A cliente já vinha com uma ideia bem estruturada.",
			"Tipografias: Ayshana & Baby, Colombia e Orchid.",
		],
		tags: ["Identidade visual", "Beleza", "Social media"],
		tools: ["Adobe Illustrator", "Adobe Photoshop"],
		accent: "pink",
		// Prancha única do Behance dividida nas suas 4 seções (recortes da versão 3100px).
		gallery: [
			group(
				"Identidade visual",
				img("01", 0.951, { featured: true, caption: "ID visual" }),
				img("02", 3.243, { caption: "Paleta de cores" }),
				img("03", 1.333, { caption: "Conceito e tipografia" }),
			),
			group("Redes sociais", img("04", 1.413, { caption: "Redes sociais" })),
		],
		behanceUrl: behance("200796733/ID-Visual-(Maira-Camila-Lash-Design)"),
	},
	{
		slug: "video-institucional-selettra",
		title: "Vídeo institucional Selettra",
		client: "Selettra Automação e Robótica",
		year: 2024,
		categories: ["Audiovisual"],
		summary:
			"Tratamento e edição de vídeo institucional, da concepção à implantação de um projeto de automação.",
		role: ["Edição de vídeo", "Tratamento e correção de cor"],
		overview: {
			context: [
				"Tratamento e edição de um vídeo institucional para um dos projetos da Selettra, empresa de automação e robótica. Foi um processo super tranquilo e divertido de editar.",
			],
			goal: [
				"O intuito era apresentar o projeto mostrando as facetas de seu processo, desde a concepção, testes e implantação, de forma fluida e elegante.",
			],
			solution: [
				"Com cortes ritmados, alternância entre ângulos, uso de efeitos e correções de cores, o espectador é levado para dentro do processo e o resultado ficou de acordo com as necessidades do cliente!",
			],
		},
		tags: ["Edição de vídeo", "Correção de cor", "Vídeo institucional"],
		tools: [],
		accent: "cocoa",
		gallery: [],
		videos: [video("-kh8uGJGAtZ")],
		behanceUrl: behance("197948419/Audiovisual-Video-Institucional-(Selettra)"),
	},
	{
		slug: "nutri-vitta",
		title: "Nutri Vitta",
		client: "Nutri Vitta · consultório",
		year: 2024,
		categories: ["Branding", "Social Media"],
		summary:
			"Conceito de marca, logotipo, pattern, submarca e materiais impressos e digitais para um consultório de nutrição.",
		role: [
			"Conceito de marca",
			"Logotipo, pattern e submarca",
			"Materiais impressos e redes sociais",
		],
		overview: {
			context: [
				"Para este projeto foram desenvolvidos conceito de marca, logotipo, pattern, submarca, aplicações e materiais para as redes sociais, assim como materiais impressos e virtuais.",
				"É uma demonstração, além da identidade visual, da minha diagramação, tratamento de imagens e construção de materiais para mídias sociais e impressos.",
			],
		},
		tags: ["Identidade visual", "Pattern", "Redes sociais", "Impressos"],
		tools: ["Adobe Photoshop", "Adobe Illustrator"],
		accent: "sun",
		gallery: [
			group(
				"Identidade visual",
				img("01", 1.777, { featured: true }),
				img("02", 1.777),
				img("03", 1.777),
				img("04", 1.777),
			),
			group("Aplicações", img("05", 1.501)),
			group(
				"Redes sociais",
				img("06", 1.777),
				img("07", 1.777),
				img("08", 1.777),
			),
		],
		behanceUrl: behance(
			"196857863/Nutri-Vitta-Branding-e-Redes-Sociais-(Consultorio)",
		),
	},
	{
		slug: "berry-confeitaria",
		title: "Berry Confeitaria",
		client: "Berry Confeitaria",
		year: 2024,
		categories: ["Branding"],
		summary: "Identidade visual e logotipo para uma confeitaria.",
		role: ["Identidade visual", "Logotipo"],
		overview: {},
		tags: ["Identidade visual", "Logotipo", "Brand identity"],
		tools: ["Adobe Photoshop", "Adobe Illustrator", "Canva"],
		accent: "coral",
		gallery: [
			group(
				"Aplicações",
				img("01", 1.333, { featured: true }),
				img("02", 1.501),
				img("03", 1.125),
				img("04", 1.125),
				img("05", 1.25),
			),
		],
		videos: [video("QHrV8XzvME5"), video("N_Bvfj47JHb")],
		behanceUrl: behance("196027285/Identidade-Visual-Berry-Confeitaria"),
	},
	{
		slug: "mai-decor",
		title: "Mai Decor",
		client: "Mai Decor",
		year: 2024,
		categories: ["Branding"],
		summary:
			"Logotipo colorido e festivo para uma loja de artigos de festa e decoração.",
		role: ["Estudos e esboços", "Painéis semânticos", "Logotipo e aplicações"],
		overview: {
			context: [
				"Mai Decor é uma loja que visa a venda de produtos voltados para a área de festas e decoração!",
			],
			goal: [
				"A proposta era um logotipo colorido, que chamasse a atenção e que contivesse algum ícone que passasse uma ideia de fofura — um coração ou borboleta, à escolha da cliente.",
			],
			challenge: [
				"Foram feitos alguns estudos e esboços como possíveis opções, com cores fortes, que pudessem destacar a marca em relação à sua concorrência.",
			],
			solution: [
				"Foram feitos dois painéis semânticos, pensando em cores, texturas, produtos e conceitos. Assim, foram escolhidas as cores, a versão do logotipo favorita da cliente, que mais fazia sentido com o segmento de produtos, e as tipografias, que passam um ar mais divertido, delicado, festivo e que remetem à infância, assim como as cores mais claras.",
				"Por fim, foram feitas algumas aplicações como flyers de agradecimento pela compra, adesivos, cartão de visitas e um modelo de imagem para ser aplicado na foto do produto a ser vendido nas plataformas digitais.",
			],
		},
		tags: ["Logotipo", "Painel semântico", "Aplicações"],
		tools: ["Adobe Photoshop", "Adobe Illustrator"],
		accent: "pink",
		gallery: [
			group("Logotipo", img("01", 1.501, { featured: true })),
			group(
				"Estudos e painéis semânticos",
				img("02", 0.943),
				img("03", 1.501),
				img("04", 1.501),
			),
			group("Cores e tipografia", img("05", 1.501), img("06", 1.501)),
			group(
				"Aplicações",
				img("07", 1.499),
				img("08", 1.6),
				img("09", 1.333),
				img("10", 1.333),
				img("11", 1),
			),
		],
		behanceUrl: behance("193558491/Mai-Decor-Identidade-Visual"),
	},
	{
		slug: "materiais-graficos-supper-tnt",
		title: "Materiais gráficos Supper TNT",
		client: "Supper TNT",
		year: 2024,
		categories: ["Editorial", "Ilustração", "Social Media"],
		summary:
			"Catálogos, estampas, cartões, layout de site, folders e posts para uma fábrica de tecnologias em TNT.",
		role: [
			"Catálogos e folders",
			"Ilustrações para estampas",
			"Layout de site",
			"Redes sociais",
		],
		overview: {
			context: [
				"Aqui apresento meus trabalhos de design e mídias sociais favoritos que desempenhei para a empresa Supper, fábrica e distribuidora de diversas tecnologias em TNT, para segmentos diversos.",
			],
			solution: [
				"Dentre eles, catálogos, ilustrações para estampas, cartões de Natal relacionados às estampas natalinas em catálogo, layout de site, folders e postagens para redes sociais.",
			],
		},
		credits: [
			"Feitos em colaboração com outros setores com relação a conteúdo e, no caso de estampas, com arte final",
		],
		tags: ["Catálogo", "Estampas", "Layout de site", "Folders"],
		tools: [
			"Adobe Photoshop",
			"Adobe Illustrator",
			"Adobe InDesign",
			"CorelDRAW",
			"WordPress",
			"Elementor Pro",
			"Figma",
		],
		accent: "cream",
		gallery: [
			group(
				"Catálogos e folders",
				img("01", 1.501, { featured: true }),
				img("02", 1.501),
				img("03", 1.501),
				img("04", 1.501),
				img("05", 1.571),
			),
			group("Cartões de Natal", img("06", 1.2), img("07", 1.2)),
			group("Estampas", img("08", 1.499)),
			group("Redes sociais", img("09", 1.501)),
			group("Layout de site", img("10", 1.617), img("11", 1.505)),
		],
		behanceUrl: behance("191820593/Materiais-Graficos-Supper-TNT"),
	},
	{
		slug: "planner-um-ano-magico",
		title: "Planner “Um Ano Mágico”",
		client: "Projeto pessoal",
		year: 2024,
		categories: ["Ilustração", "Editorial"],
		summary:
			"Planner, calendário de mesa e cadernetas com ilustrações desenvolvidas especialmente para a linha.",
		role: ["Ilustração", "Diagramação", "Projeto do produto"],
		overview: {
			context: [
				"O projeto do Planner “Um Ano Mágico” vem de uma necessidade pessoal de encontrar um método de organização e autoconhecimento, assim como controle de hábitos, que mais combine com a personalidade do usuário.",
			],
			goal: [
				"Nele, temos planejamento semanal e páginas especialmente dedicadas para se observar diariamente e cuidar melhor do seu corpo e de seus hábitos.",
			],
			solution: [
				"Com ilustrações especialmente desenvolvidas para esta linha, apresento ainda o calendário de mesa e cadernetas, que são simples em sua composição e diagramação, mas eficazes para cumprir o seu objetivo, trazendo lindos desenhos em si.",
			],
		},
		tags: ["Planner", "Calendário", "Ilustração", "Diagramação"],
		tools: ["Adobe Photoshop", "Krita", "Adobe Illustrator", "Adobe InDesign"],
		accent: "sun",
		gallery: [
			group(
				"Planner",
				img("01", 1.538, { featured: true }),
				img("02", 1.538),
				img("03", 1.538),
			),
			group("Cadernetas", img("04", 1.354)),
			group("Calendário de mesa", img("05", 1.333), img("06", 1.333)),
			group(
				"Miolo do planner",
				...[
					"07",
					"08",
					"09",
					"10",
					"11",
					"12",
					"13",
					"14",
					"15",
					"16",
					"17",
				].map((f) => img(f, 1400 / 1980)),
			),
		],
		behanceUrl: behance("191531611/Planner-e-Cadernetas-Um-Ano-Magico"),
		featured: true,
	},
	{
		slug: "felice-massas-artesanais",
		title: "Felice Massas Artesanais",
		client: "Felice Massas Artesanais",
		year: 2024,
		categories: ["Branding"],
		summary:
			"Identidade visual e cardápio para uma marca de massas artesanais.",
		role: ["Identidade visual", "Menu"],
		overview: {},
		tags: ["Identidade visual", "Logotipo", "Menu"],
		tools: ["Adobe Photoshop", "CorelDRAW", "Adobe Illustrator"],
		accent: "coral",
		gallery: [
			group(
				"Identidade visual",
				img("01", 2.184, {
					featured: true,
					caption: "Logotipo",
				}),
				img("02", 2.16),
				img("03", 2.262, {
					caption: "Conceito do logotipo",
				}),
				img("04", 2.198, { caption: "Cores" }),
				img("05", 2.201, {
					caption: "Tipografia",
				}),
			),
			group(
				"Aplicações",
				img("06", 2.198, {
					caption: "Menu de lasanhas",
				}),
				img("07", 2.208, {
					caption: "Aplicações",
				}),
			),
		],
		behanceUrl: behance("189765737/Identidade-Visual-Felice-Massas-Artesanais"),
	},
];

/** Resolve os nomes de arquivo para caminhos em `public/projects/<slug>/`. */
export const projects: Project[] = projectData.map((p) => {
	const dir = `/projects/${p.slug}`;
	return {
		...p,
		cover: `${dir}/cover.webp`,
		gallery: p.gallery.map((g) => ({
			...g,
			images: g.images.map((i) => ({ ...i, src: `${dir}/${i.src}.webp` })),
		})),
	};
});

export function getProject(slug: string) {
	return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
	const index = projects.findIndex((p) => p.slug === slug);
	return projects[(index + 1) % projects.length];
}

export function categoryFromSlug(slug?: string): Category | undefined {
	return categories.find((c) => categorySlugs[c] === slug);
}

export function filterProjects(category?: Category) {
	return category
		? projects.filter((p) => p.categories.includes(category))
		: projects;
}

/** Categorias com pelo menos um projeto (as vazias não aparecem nos filtros). */
export const activeCategories = categories.filter(
	(c) => filterProjects(c).length > 0,
);

export const featuredProjects = projects.filter((p) => p.featured);
