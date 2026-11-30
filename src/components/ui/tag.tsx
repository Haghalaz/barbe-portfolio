import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type TagProps = ComponentPropsWithoutRef<"span"> & {
	tone?: "outline" | "solid" | "light";
};

export function Tag({ tone = "outline", className, ...props }: TagProps) {
	return (
		<span
			className={cn(
				"inline-flex items-center gap-1 rounded-pill px-3 py-1 text-xs font-semibold tracking-wide",
				tone === "outline" && "border-[1.5px] border-current",
				tone === "solid" && "bg-cocoa text-sun",
				tone === "light" && "bg-white/85 text-cocoa",
				className,
			)}
			{...props}
		/>
	);
}
