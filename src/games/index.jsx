import bgHome from '../assets/images/bg_home.jpg';
import games03 from '../assets/images/games_3.webp';
import games05 from '../assets/images/games_5.webp';
import btnDownload from '../assets/images/games_download.png';
import h1Games from '../assets/images/h1_games.webp';
import BackButton from '../components/BackButton';
import RenderList from '../components/RenderList';
import Wrapped from '../Wrapped';

const CARD_DATA = [
	{
		img: games03,
		imgBtnDownload: btnDownload,
		pathDownload: 'games/war-thunder',
		pathDownloadCustom: 'http://203.113.152.210/DL/40GB.rar',
		alt: 'War Thunder (40GB)',
	},
	{
		img: games05,
		imgBtnDownload: btnDownload,
		pathDownload: 'games/x-plane-11',
		pathDownloadCustom: 'http://203.113.152.210/DL/10GB.rar',
		alt: 'X-Plane 11 (10GB)',
	},
];

const GAMES_GRID_SIZE = { xs: 12, sm: 6, md: 4, lg: 3 };

export default function Games() {
	return (
		<Wrapped backgroundImage={bgHome}>
			<div className="py-2 flex flex-col">
				<BackButton />
				<div className="w-[min(200px,50vw)] h-auto mt-2 mb-6 sm:mb-8">
					<img
						src={h1Games}
						className="w-full h-auto object-contain"
						decoding="async"
						alt="Games"
					/>
				</div>
				<RenderList data={CARD_DATA} gridSize={GAMES_GRID_SIZE} />
			</div>
		</Wrapped>
	);
}
