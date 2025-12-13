import { createFileRoute } from "@tanstack/react-router";
import { Instagram, Linkedin } from "lucide-react";

export const Route = createFileRoute("/")({
	component: App,
});

function App() {
	const experience = [
		{
			title: "Freelancer_",
			description: [
				"Desenvolvimento de identidades visuais e social media para pequenos empreendedores, e pós-produção audiovisual para empresas como Selettra Automação e Robótica e psicólogos volantes.",
			],
		},
		{
			title: "Estagiária de marketing_",
			subtitle: "Supper TNT · 07.22 – 07.23",
			description: [
				"Desenvolvimento de materiais promocionais, identidades para campanhas e postagens para redes sociais.",
				"Planejamento de marketing e social media, copy e treinamento da equipe.",
				"Auxílio no planejamento e montagem de estandes em feiras como a AB Casa.",
			],
		},
		{
			title: "Auxiliar de design_",
			subtitle: "Supper TNT · 07.23 – 03.24",
			description: [
				"Desenvolvimento de website do wireframe ao layout final.",
				"Criação de ilustrações para estampas de produtos têxteis.",
				"Diagramação de materiais digitais e impressos.",
				"Produção e pós-produção de vídeos institucionais.",
			],
		},
		{
			title: "Designer júnior_",
			subtitle: "Deepzo Marktech · 08.24 – atual",
			description: [
				"Key visuals para marcas e campanhas do setor pet e agro.",
				"Identidade visual para produtos digitais e mídia off.",
				"Direção de arte e pós-produção audiovisual.",
				"Desenvolvimento estratégico de embalagens.",
			],
		},
	];

	return (
		<main className="bg-[#FFD66F] text-[#332015]">
			<div className="mx-auto max-w-5xl px-4 sm:px-8 lg:px-16 py-12 space-y-12 pb-48">
				{/* Imagem */}
				<img
					className="mx-auto w-full max-w-xs sm:max-w-md aspect-square object-contain"
					src="/barbe.png"
					alt="designer"
				/>

				{/* Perfil */}
				<section className="space-y-4">
					<h2 className="text-3xl sm:text-4xl climate-crisis">
						Perfil criativo
					</h2>

					<p className="leading-relaxed">
						Muito prazer, eu sou a Bárbara!
						<br />
						<br />
						Sou uma profissional da área criativa com experiência em design
						gráfico, ilustração, edição de vídeos e prototipagem web. Prezo por
						trabalhar com propósito, ajudando marcas a construírem uma
						comunicação visual funcional e original.
					</p>
				</section>

				{/* Experiência */}
				<section className="space-y-10">
					<h2 className="text-2xl sm:text-3xl climate-crisis">
						Minha Experiência
					</h2>

					{experience.map((exp) => (
						<Experience
							key={exp.title}
							title={exp.title}
							subtitle={exp.subtitle}
							description={exp.description.join("\n")}
						/>
					))}
				</section>

				{/* Contato */}
				<section className="space-y-6">
					<h2 className="text-2xl sm:text-3xl climate-crisis">Contato</h2>

					<p className="leading-relaxed">
						Seja para uma oportunidade profissional ou um projeto pontual, estou
						disponível para conversar. Vamos entender como posso contribuir com
						a sua equipe ou marca.
					</p>

					<div className="flex flex-col sm:flex-row items-center justify-center gap-4">
						<SocialButton icon={<Instagram />} label="Instagram" />
						<SocialButton icon={<Linkedin />} label="LinkedIn" />
					</div>
				</section>
			</div>
		</main>
	);
}

function Experience({
	title,
	subtitle,
	description,
}: {
	title: string;
	subtitle?: string;
	description: string;
}) {
	return (
		<div className="space-y-2">
			<div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
				<p className="italic text-lg sm:text-xl font-bold">{title}</p>
				{subtitle && (
					<small className="text-sm text-[#332015]/70">{subtitle}</small>
				)}
			</div>

			<p className="text-sm sm:text-base leading-relaxed whitespace-pre-line">
				{description}
			</p>
		</div>
	);
}

function SocialButton({
	icon,
	label,
}: {
	icon: React.ReactNode;
	label: string;
}) {
	return (
		<div className="flex items-center gap-2 bg-white px-4 py-3 rounded-lg hover:scale-105 transition">
			<span className="w-5 h-5">{icon}</span>
			<span>{label}</span>
		</div>
	);
}
