import { Grid } from '@mui/material';
import film6dot46gb from '../assets/images/films_item6.46GB.png';
import bgHome from '../assets/images/bg_home.jpg';
import filmsInfoBg from '../assets/images/films_4k_info.webp';
import btnDownload from '../assets/images/films_download.png';
import film6dot63gb from '../assets/images/films_item6.63GB.png';
import film6dot83gb from '../assets/images/films_item6.83GB.png';
import film6dot85gb from '../assets/images/films_item6.85GB.png';
import film6dot94gb from '../assets/images/films_item6.94GB.png';
import film7dot1gb from '../assets/images/films_item7.1GB.png';
import film7dot23gb from '../assets/images/films_item7.23GB.png';
import h1Films from '../assets/images/h1_films.webp';
import BackButton from '../components/BackButton';
import RenderList from '../components/RenderList';
import Wrapped from '../Wrapped';

const DATA_IMG = [
	film6dot94gb,
	film6dot83gb,
	film6dot94gb,
	film6dot94gb,
	film7dot1gb,
	film6dot85gb,
	film6dot63gb,
	film7dot23gb,
	film6dot46gb,
	film6dot94gb,
];

const CARD_DATA = DATA_IMG.map((img, index) => {
	const indexFilms = `${index + 1}`;
	const indexFilmsDown = [1, 3, 4].includes(index + 1) ? '10' : indexFilms;
	return {
		h1Text: `Tập ${indexFilms}.mkv`,
		img,
		imgBtnDownload: btnDownload,
		pathDownload: `phim4k/tap${indexFilmsDown}.mkv`,
		alt: `Tập ${indexFilms}.mkv`,
	};
});

const FILMS_GRID_SIZE = { xs: 12, sm: 6, md: 4, lg: 3 };

export default function Films() {
	return (
		<Wrapped backgroundImage={bgHome}>
			<div className="py-2 flex flex-col">
				<BackButton />
				<div className="w-[min(200px,50vw)] h-auto mt-2 mb-6 sm:mb-8">
					<img
						src={h1Films}
						className="w-full h-auto object-contain"
						decoding="async"
						alt="Phim 4K"
					/>
				</div>
				<Grid container spacing={{ xs: 2, md: 3 }} columns={12}>
					<Grid size={{ xs: 12, md: 4, lg: 3.5 }}>
						<div className="w-full max-w-[420px] mx-auto md:mx-0 h-auto mb-2 md:mb-0">
							<img
								src={filmsInfoBg}
								className="w-full h-auto object-contain"
								decoding="async"
								alt="Thông tin phim 4K"
							/>
						</div>
					</Grid>
					<Grid size={{ xs: 12, md: 8, lg: 8.5 }}>
						<RenderList data={CARD_DATA} gridSize={FILMS_GRID_SIZE} />
					</Grid>
				</Grid>
			</div>
		</Wrapped>
	);
}
