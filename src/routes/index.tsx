import { createFileRoute } from "@tanstack/react-router";
import { Areas } from "@/components/home/areas";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { Hero } from "@/components/home/hero";
import { Page } from "@/components/layout/page";

export const Route = createFileRoute("/")({
	component: HomePage,
});

function HomePage() {
	return (
		<Page>
			<Hero />
			<FeaturedProjects />
			<Areas />
		</Page>
	);
}
