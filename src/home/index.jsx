import bgHome from '../assets/images/bg_home.webp';
import cardFilms4k from '../assets/images/card_films.png';
import cardFilms4kHover from '../assets/images/card_films_hover.png';
import cardGames from '../assets/images/card_game.png';
import cardGamesHover from '../assets/images/card_game_hover.png';
import cardSystem from '../assets/images/card_system.png';
import cardSystemHover from '../assets/images/card_system_hover.png';
import h1Home from '../assets/images/h1_home.webp';
import RenderList from '../components/RenderList';
import Wrapped from '../Wrapped';

const CARD_DATA = [
	{
		img: cardFilms4k,
		imgHover: cardFilms4kHover,
		path: '/films',
		alt: 'Phim 4K',
	},
	{
		img: cardGames,
		imgHover: cardGamesHover,
		path: '/games',
		alt: 'Games',
	},
	{
		img: cardSystem,
		imgHover: cardSystemHover,
		path: '/operating-systems',
		alt: 'Hệ điều hành',
	},
];

const HOME_GRID_SIZE = { xs: 12, sm: 4 };

export default function Home() {
	return (
		<Wrapped backgroundImage={bgHome} scrollKey="/">
			<div className="py-2 flex flex-col">
				<div className="w-[min(480px,90vw)] h-auto mb-6 sm:mb-8">
					<img
						src={h1Home}
						className="w-full h-auto object-contain"
						decoding="async"
						alt="Lead The Speed"
					/>
				</div>
				<div className="w-full md:w-[75%] lg:w-[65%]">
					<RenderList data={CARD_DATA} gridSize={HOME_GRID_SIZE} />
				</div>
			</div>
		</Wrapped>
	);
}
