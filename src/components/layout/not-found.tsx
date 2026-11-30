import { Link } from "@tanstack/react-router";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Page } from "./page";

export function NotFound() {
	return (
		<Page className="py-section">
			<SectionHeading
				as="h1"
				size="page"
				eyebrow="Erro 404"
				title="Ops! Página não encontrada."
			>
				<p>O endereço pode ter mudado ou ainda não existe.</p>
			</SectionHeading>
			<Link to="/" className={`${buttonVariants()} mt-8`}>
				Voltar para a Home
			</Link>
		</Page>
	);
}
