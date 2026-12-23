import Container from '@mui/material/Container';
import CssBaseline from '@mui/material/CssBaseline';
import AppTheme from './theme/AppTheme';

export default function Wrapped({ children, backgroundImage, styleDiv, ...props }) {
	return (
		<AppTheme {...props}>
			<div
				className="relative min-h-screen w-full flex flex-col"
				style={styleDiv}
			>
				<CssBaseline enableColorScheme />

				{backgroundImage && (
					<div
						aria-hidden="true"
						className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat pointer-events-none"
						style={{ backgroundImage: `url(${backgroundImage})` }}
					/>
				)}

				<Container
					maxWidth="lg"
					component="main"
					sx={{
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
