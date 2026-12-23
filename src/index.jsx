import { StyledEngineProvider } from '@mui/material/styles';
import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import { BrowserRouter, useRoutes } from 'react-router-dom';
import './style.css';

const Home = React.lazy(() => import('./home'));
const Films = React.lazy(() => import('./films'));
const Games = React.lazy(() => import('./games'));
const OperatingSystems = React.lazy(() => import('./operating-systems'));
const PageNotFound = React.lazy(() => import('./notfoundpage'));

function AppRoutes() {
	return useRoutes([
		{ path: '/', element: <Home /> },
		{ path: '/films', element: <Films /> },
		{ path: '/games', element: <Games /> },
		{ path: '/operating-systems', element: <OperatingSystems /> },
		{ path: '*', element: <PageNotFound /> },
	]);
}

ReactDOM.createRoot(document.getElementById('root')).render(
	<React.StrictMode>
		<StyledEngineProvider injectFirst>
			<BrowserRouter>
				<React.Suspense fallback={<div className="min-h-screen bg-[#020817]" />}>
					<AppRoutes />
				</React.Suspense>
			</BrowserRouter>
		</StyledEngineProvider>
	</React.StrictMode>,
);
