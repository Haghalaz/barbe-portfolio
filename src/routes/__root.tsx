import { createRootRoute, Outlet } from "@tanstack/react-router";
import { Footer } from "@/components/layout/footer";
import { Sidebar } from "@/components/layout/sidebar";

export const Route = createRootRoute({
	component: () => (
		<main className="h-screen lg:grid lg:grid-cols-12 lg:overflow-hidden">
			<Sidebar />

			<section className="overflow-y-auto flex flex-col lg:col-span-9">
				<Outlet />
				<Footer />
			</section>
		</main>
	),
});
