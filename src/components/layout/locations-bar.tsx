import { Globe } from "lucide-react";
import { Marquee } from "@/components/ui/marquee";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

export function LocationsBar({ className }: { className?: string }) {
	return (
		<div className={cn("w-full bg-ink text-white", className)}>
			<p className="sr-only">Localidades: {site.locations.join(", ")}</p>
			<Marquee
				pauseOnHover
				aria-hidden
				className="py-2.5 text-sm font-medium [--duration:28s]"
			>
				{site.locations.map((place) => (
					<span key={place} className="flex items-center gap-4">
						{place}
						<Globe className="size-4 text-pink" />
					</span>
				))}
			</Marquee>
		</div>
	);
}
