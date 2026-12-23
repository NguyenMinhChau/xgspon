import Typography from '@mui/material/Typography';
import bgHome from '../assets/images/bg_home.jpg';
import page404 from '../assets/images/page_404.webp';
import BackButton from '../components/BackButton';
import Wrapped from '../Wrapped';

export default function PageNotFound() {
	return (
		<Wrapped backgroundImage={bgHome}>
			<div className="py-2 flex flex-col flex-1">
				<BackButton />
				<div className="flex flex-col items-center justify-center flex-1 text-center gap-4 py-8">
					<img
						src={page404}
						alt="404 - Không tìm thấy trang"
						className="w-[min(360px,80vw)] h-auto object-contain"
						decoding="async"
					/>
					<Typography variant="h5" sx={{ color: '#fff', fontWeight: 600 }}>
						Trang bạn tìm kiếm không tồn tại
					</Typography>
				</div>
			</div>
		</Wrapped>
	);
}
