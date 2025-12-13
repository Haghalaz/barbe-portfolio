import { Instagram, Linkedin, Mail, Phone } from "lucide-react";

export function Footer() {
	return (
		<footer className="bg-[#F9F1E2] relative">
			<img
				className="w-full h-24 object-cover absolute -top-24 left-0"
				src="border.svg"
				alt=""
			/>

			<div className="flex flex-col items-center text-center px-6 py-20">
				<p className="text-sm md:text-base text-[#3B2A1A] mb-6">
					Obrigada pela sua atenção
				</p>

				<h2 className="font-black text-[#3B2A1A] leading-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl climate-crisis">
					Less rush.
					<br />
					More wonder.
				</h2>

				<nav className="flex gap-6 mt-10 text-sm md:text-base text-[#3B2A1A] flex-wrap justify-center">
					<span className="underline underline-offset-4 cursor-pointer">
						Home
					</span>
					<span className="underline underline-offset-4 cursor-pointer">
						Sobre mim
					</span>
					<span className="underline underline-offset-4 cursor-pointer">
						Contato
					</span>
				</nav>

				<div className="flex gap-6 mt-10 text-[#3B2A1A]">
					<Instagram className="w-5 h-5 cursor-pointer" />
					<Linkedin className="w-5 h-5 cursor-pointer" />
					<Phone className="w-5 h-5 cursor-pointer" />
					<Mail className="w-5 h-5 cursor-pointer" />
				</div>
			</div>
		</footer>
	);
}
