import Container from '@mui/material/Container';
import CssBaseline from '@mui/material/CssBaseline';
import AppTheme from './theme/AppTheme';

export default function Wrapped({ children, backgroundImage, styleDiv, ...props }) {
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
