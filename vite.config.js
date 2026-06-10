import { defineConfig } from 'vite';

// GitHub Pages serves the project at https://lokat24.github.io/KOS-BLOCK/, so the
// built asset URLs must be prefixed with the repo name. The dev server keeps the
// root base so `npm run dev` still works at http://localhost:5173/.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/KOS-BLOCK/' : '/',
}));
