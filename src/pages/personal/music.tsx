import { HeroSection } from "@components/HeroSection";
import { MusicList } from "@components/MusicList";
import { PageWrapper } from "@components/PageWrapper";
import { music } from "@utils/music";
import { Lottie } from "lottie-react";
import * as React from "react";

import beat from "../../../public/lottie/beat.json";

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
							{i !== music.length - 1 ? (
								<Lottie src={beat} autoplay loop className="h-10" />
							) : null}
						</React.Fragment>
					))}
				</section>
			</div>
		</PageWrapper>
	);
}
