import Container from '@mui/material/Container';
import CssBaseline from '@mui/material/CssBaseline';
import { useEffect } from 'react';
import AppTheme from './theme/AppTheme';

export default function Wrapped({
	children,
	backgroundImage,
	scrollKey,
	styleDiv,
	...props
}) {
	useEffect(() => {
		if (!scrollKey) {
			window.scrollTo({ top: 0, behavior: 'instant' });
			return undefined;
		}

		const storageKey = `scroll:${scrollKey}`;
		const savedY = Number(sessionStorage.getItem(storageKey) || 0);
		if (savedY > 0) {
			requestAnimationFrame(() => {
				window.scrollTo({ top: savedY, behavior: 'instant' });
			});
		}

		let rafId = 0;
		const handleScroll = () => {
			if (rafId) return;
			rafId = requestAnimationFrame(() => {
				sessionStorage.setItem(storageKey, String(window.scrollY));
				rafId = 0;
			});
		};

		window.addEventListener('scroll', handleScroll, { passive: true });
		return () => {
			window.removeEventListener('scroll', handleScroll);
			if (rafId) cancelAnimationFrame(rafId);
		};
	}, [scrollKey]);

	return (
		<AppTheme {...props}>
			<div
				className="relative isolate min-h-dvh w-full flex flex-col bg-[#020817] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
				style={styleDiv}
			>
				<CssBaseline enableColorScheme />

				{backgroundImage && (
					<div
						aria-hidden="true"
						className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
						style={{ backgroundImage: `url(${backgroundImage})` }}
					/>
				)}

				<Container
					maxWidth="lg"
					component="main"
					sx={{
						position: 'relative',
						zIndex: 1,
						display: 'flex',
						flexDirection: 'column',
						flex: 1,
						px: { xs: 2, sm: 3, md: 5, lg: 6 },
						py: { xs: 3, sm: 4, md: 6 },
						gap: { xs: 2, md: 4 },
					}}
				>
					{children}
				</Container>
			</div>
		</AppTheme>
	);
}
