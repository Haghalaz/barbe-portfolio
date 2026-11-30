import {
	createRootRoute,
	HeadContent,
	Outlet,
	useLocation,
} from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { Closing } from "@/components/contact/closing";
import { MobileNav } from "@/components/layout/mobile-nav";
import { NotFound } from "@/components/layout/not-found";
import { Sidebar } from "@/components/layout/sidebar";
import { pageTitle } from "@/config/site";

export const Route = createRootRoute({
	head: () => ({ meta: [{ title: pageTitle() }] }),
	component: RootLayout,
	notFoundComponent: NotFound,
});

function RootLayout() {
	const pathname = useLocation({ select: (l) => l.pathname });
	const showFooter = pathname !== "/contato";

	return (
		<MotionConfig reducedMotion="user">
			<HeadContent />
			<a
				href="#conteudo"
				className="sr-only z-50 rounded-xl bg-white px-4 py-2 font-bold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
			>
				Pular para o conteúdo
			</a>

			<div className="min-h-dvh lg:flex">
				<Sidebar />
				<MobileNav />

				<div className="flex min-w-0 flex-1 flex-col">
					{/* biome-ignore lint/correctness/useUniqueElementIds: alvo único do link "pular para o conteúdo" */}
					<main id="conteudo" className="flex-1 pt-10 lg:pt-16">
						<Outlet />
					</main>
					{showFooter && <Closing />}
				</div>
			</div>
		</MotionConfig>
	);
}
