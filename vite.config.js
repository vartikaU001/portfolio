import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Vite configuration: combines React JSX compilation with Tailwind CSS v4 processing
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
