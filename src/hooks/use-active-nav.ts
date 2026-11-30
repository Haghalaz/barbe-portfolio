import { useLocation } from "@tanstack/react-router";
import type { NavItem } from "@/config/site";

/** Retorna se o item de navegação corresponde à rota atual (inclui sub-rotas). */
export function useIsActive() {
	const pathname = useLocation({ select: (l) => l.pathname });
	return (to: NavItem["to"]) =>
		to === "/" ? pathname === "/" : pathname.startsWith(to);
}
