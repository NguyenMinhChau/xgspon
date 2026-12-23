import { useNavigate } from 'react-router-dom';
import btnBack from '../assets/images/btn_back.png';

export default function BackButton({ to = '/' }) {
	const navigate = useNavigate();

	return (
		<button
			type="button"
			onClick={() => navigate(to)}
			aria-label="Quay lại trang chủ"
			className="w-[min(120px,30vw)] h-auto mb-4 cursor-pointer bg-transparent border-0 p-0 text-left transition-transform duration-300 hover:scale-105 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-sky-400 focus-visible:outline-offset-4 rounded-lg"
		>
			<img
				src={btnBack}
				className="w-full h-auto object-contain"
				decoding="async"
				alt="Quay lại"
			/>
		</button>
	);
}
