import { useEffect } from "react";

/** Bloqueia o scroll do body enquanto `locked` for verdadeiro. */
export function useLockBodyScroll(locked: boolean) {
	useEffect(() => {
		if (!locked) return;
		const previous = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = previous;
		};
	}, [locked]);
}
