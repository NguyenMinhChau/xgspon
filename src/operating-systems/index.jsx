import bgHome from '../assets/images/bg_home.jpg';
import h1Systems from '../assets/images/h1_system.webp';
import ubuntuSystem from '../assets/images/system_1.png';
import win11System from '../assets/images/system_2.png';
import btnDownload from '../assets/images/system_download.png';
import BackButton from '../components/BackButton';
import RenderList from '../components/RenderList';
import Wrapped from '../Wrapped';

const CARD_DATA = [
	{
		img: ubuntuSystem,
		imgBtnDownload: btnDownload,
		pathDownload: 'hedieuhanh/ubuntu-24.04.3-lts.iso',
		alt: 'Ubuntu 24.04.3 LTS',
	},
	{
		img: win11System,
		imgBtnDownload: btnDownload,
		pathDownload: 'hedieuhanh/windows-11-disk-image-x64.iso',
		alt: 'Windows 11 x64',
	},
];

const OS_GRID_SIZE = { xs: 12, sm: 6, md: 6, lg: 5 };

export default function OperatingSystems() {
	return (
		<Wrapped backgroundImage={bgHome}>
			<div className="py-2 flex flex-col">
				<BackButton />
				<div className="w-[min(200px,50vw)] h-auto mt-2 mb-6 sm:mb-8">
					<img
						src={h1Systems}
						className="w-full h-auto object-contain"
						decoding="async"
						alt="Hệ điều hành"
					/>
				</div>
				<RenderList data={CARD_DATA} gridSize={OS_GRID_SIZE} />
			</div>
		</Wrapped>
	);
}
