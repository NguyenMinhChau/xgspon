import Alert from '@mui/material/Alert';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Snackbar from '@mui/material/Snackbar';
import { styled } from '@mui/material/styles';
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const StyledCard = styled(Card)({
	display: 'flex',
	flexDirection: 'column',
	padding: 0,
	height: '100%',
	backgroundColor: 'transparent',
	border: 'none',
	boxShadow: 'none',
	position: 'relative',
	overflow: 'visible',
	transition: 'transform 0.25s ease',
	'&:hover': {
		cursor: 'pointer',
		transform: 'scale(1.015)',
	},
	'&:focus-visible': {
		outline: '3px solid hsla(210, 98%, 58%, 0.85)',
		outlineOffset: '4px',
		borderRadius: '12px',
	},
});

const CardItem = memo(function CardItem({ item, gridSize, onNavigate, onDownload }) {
	const {
		h1Text,
		img,
		imgHover,
		path,
		imgBtnDownload,
		alt,
		pathDownload,
		pathDownloadCustom,
	} = item;

	const [isHovered, setIsHovered] = useState(false);

	useEffect(() => {
		if (!imgHover) return;
		const preloaded = new Image();
		preloaded.src = imgHover;
	}, [imgHover]);

	const isInteractive = Boolean(path);
	const canDownload = Boolean(pathDownload || pathDownloadCustom);
	const displayImg = isHovered && imgHover ? imgHover : img;

	const handleCardActivate = () => {
		if (path) {
			onNavigate(path);
		} else if (canDownload) {
			onDownload(pathDownload, pathDownloadCustom);
		}
	};

	const handleKeyDown = (e) => {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			handleCardActivate();
		}
	};

	return (
		<Grid size={gridSize}>
			<StyledCard
				variant="outlined"
				onMouseEnter={() => setIsHovered(true)}
				onMouseLeave={() => setIsHovered(false)}
				onFocus={() => setIsHovered(true)}
				onBlur={() => setIsHovered(false)}
				onClick={isInteractive ? handleCardActivate : undefined}
				onKeyDown={handleKeyDown}
				tabIndex={0}
				role={isInteractive ? 'link' : 'article'}
				aria-label={h1Text || alt || 'Thẻ nội dung'}
			>
				{h1Text && (
					<div className="absolute top-[6%] left-[7%] z-10 text-white uppercase font-bold tracking-wide text-[clamp(0.85rem,2.2vw,1.1rem)] drop-shadow-[0_2px_4px_rgba(0,0,0,0.75)] pointer-events-none">
						{h1Text}
					</div>
				)}

				<img
					src={displayImg}
					alt={alt || h1Text || 'Card Image'}
					decoding="async"
					className="w-full h-auto block object-contain select-none"
				/>

				{imgBtnDownload && canDownload && (
					<button
						type="button"
						aria-label={`Tải xuống ${h1Text || alt || 'tệp tin'}`}
						onClick={(e) => {
							e.stopPropagation();
							onDownload(pathDownload, pathDownloadCustom);
						}}
						className="absolute bottom-[4%] left-1/2 -translate-x-1/2 w-[92%] bg-transparent border-0 p-0 cursor-pointer transition-transform duration-200 hover:scale-[1.03] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-sky-400 focus-visible:outline-offset-2 rounded-md"
					>
						<img
							src={imgBtnDownload}
							alt=""
							aria-hidden="true"
							decoding="async"
							className="w-full h-auto block object-contain select-none"
						/>
					</button>
				)}
			</StyledCard>
		</Grid>
	);
});

const DEFAULT_GRID_SIZE = { xs: 12, sm: 6, md: 4 };

export default function RenderList({
	data = [],
	gridSize = DEFAULT_GRID_SIZE,
}) {
	const navigate = useNavigate();
	const lastDownloadRef = useRef(0);
	const [errorMsg, setErrorMsg] = useState('');

	const handleNavigate = useCallback(
		(path) => {
			if (path) navigate(path);
		},
		[navigate],
	);

	const handleDownload = useCallback((pathDownload, pathDownloadCustom) => {
		const now = Date.now();
		if (now - lastDownloadRef.current < 1500) {
			return;
		}
		lastDownloadRef.current = now;

		const hostIp = import.meta.env.VITE_IP_V4;
		if (!pathDownloadCustom && !hostIp) {
			setErrorMsg('Chưa cấu hình địa chỉ máy chủ tải xuống (VITE_IP_V4).');
			return;
		}

		const downloadUrl = pathDownloadCustom || `${hostIp}/${pathDownload}`;
		window.open(downloadUrl, '_self');
	}, []);

	return (
		<>
			<Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }} columns={12}>
				{data.map((item, index) => (
					<CardItem
						key={item.path || item.pathDownload || item.h1Text || index}
						item={item}
						gridSize={gridSize}
						onNavigate={handleNavigate}
						onDownload={handleDownload}
					/>
				))}
			</Grid>

			<Snackbar
				open={Boolean(errorMsg)}
				autoHideDuration={4000}
				onClose={() => setErrorMsg('')}
				anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
			>
				<Alert
					onClose={() => setErrorMsg('')}
					severity="warning"
					variant="filled"
					sx={{ width: '100%' }}
				>
					{errorMsg}
				</Alert>
			</Snackbar>
		</>
	);
}
