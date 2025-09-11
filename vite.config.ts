import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [react(), tailwindcss()],
	base: '/', // Đảm bảo base là '/' cho SPA
	build: {
		// sourcemap: false,
		outDir: 'dist', // Thư mục đầu ra mặc định của Vite
	},
	server: {
		port: 3000, // Đổi port
	},
});
