import { HeroSection } from "@components/HeroSection";
import { MusicList } from "@components/MusicList";
import { PageWrapper } from "@components/PageWrapper";
import { music } from "@utils/music";
import dynamic from "next/dynamic";
import * as React from "react";

// Large, so it loads once the page is on screen
const Beat = dynamic(() => import("@components/Beat").then((x) => x.Beat), {
	ssr: false,
	loading: () => <div className="h-10" />,
});

const metadata = {
	title: "Music Corner",
	description: "Top 10 lists for my favorite music genres",
};

export default function Music() {
	return (
		<PageWrapper metadata={metadata}>
			<HeroSection
				title="Music Corner"
				subtitle="A few top ten lists for my favorite music genres"
			/>
			<div className="flex justify-center">
				<section className="my-2 w-full max-w-4xl space-y-2 px-3 md:my-2 md:space-y-4 md:px-5">
					{music.map((list, i) => (
						<React.Fragment key={list.genre}>
							<MusicList list={list} />
							{i !== music.length - 1 ? <Beat /> : null}
						</React.Fragment>
					))}
				</section>
			</div>
		</PageWrapper>
	);
}
