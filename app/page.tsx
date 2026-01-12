import Image from "next/image";

export default function Home() {
	return (
		<div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
			<Image
				alt="avatar"
				className="relative bottom-2 rounded-full border-[6px] border-background shadow-zinc-950 drop-shadow-xl sm:bottom-5"
				src={"https://cdn.discordapp.com/avatars/877175604431171644/29d437a3b7b84e4478c2f9899a45e8df.png"}
				quality={80}
				width={135}
				height={135}
			/>
		</div>
	);
}
