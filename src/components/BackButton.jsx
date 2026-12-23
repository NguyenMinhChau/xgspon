import { useNavigate } from 'react-router-dom';
import btnBack from '../assets/images/btn_back.png';

export default function BackButton({ to = '/' }) {
	const navigate = useNavigate();

	const handleBack = () => {
		if (window.history.state?.idx > 0) {
			navigate(-1);
		} else {
			navigate(to);
		}
	};

	return (
		<div className="sticky top-[max(12px,env(safe-area-inset-top))] z-30 w-fit mb-4">
			<button
				type="button"
				onClick={handleBack}
				aria-label="Quay lại trang chủ"
				className="w-[min(120px,30vw)] h-auto cursor-pointer bg-transparent border-0 p-0 text-left block drop-shadow-[0_4px_12px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:scale-105 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-sky-400 focus-visible:outline-offset-4 rounded-full"
			>
				<img
					src={btnBack}
					className="w-full h-auto block object-contain"
					decoding="async"
					alt="Quay lại"
				/>
			</button>
		</div>
	);
}
