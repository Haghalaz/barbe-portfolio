import { Globe, Home, User } from "lucide-react";
import { Dock, DockIcon } from "@/components/ui/dock";
import { LightRays } from "@/components/ui/light-rays";
import { Marquee } from "@/components/ui/marquee";

export function Sidebar() {
	return (
		<aside className="relative h-full bg-[#EA4D40] lg:col-span-3 overflow-hidden">
			<LightRays color="#CB608F" blur={24} />

			<div className="relative z-10 flex h-full flex-col items-center justify-between gap-12">
				<Dock className="bg-white">
					<DockIcon>
						<Home />
					</DockIcon>
					<DockIcon>
						<User className="opacity-50" />
					</DockIcon>
				</Dock>

				<div className="flex flex-col items-center text-center text-white px-4">
					<h1 className="text-3xl md:text-4xl font-bold climate-crisis">
						Design Portfolio
					</h1>

					<img
						src="/computer.png"
						alt="computer illustration"
						className="max-w-55 md:max-w-xs my-4"
					/>

					<p className="max-w-xs text-sm md:text-base">
						Criar com intenção é criar com acessibilidade, sustentabilidade e
						significado.
					</p>
				</div>

				<div className="w-full bg-black text-white">
					<Marquee pauseOnHover>
						<span>Curitiba - Paraná</span>
						<Globe className="size-4 my-auto" />
						<span>São José dos Pinhais - Paraná</span>
						<Globe className="size-4 my-auto" />
					</Marquee>
				</div>
			</div>
		</aside>
	);
}
