import { defineConfig } from 'vite';
import glob from 'glob';
import injectHTML from 'vite-plugin-html-inject';
import FullReload from 'vite-plugin-full-reload';

// Сайт відкриваємо саме в Google Chrome — окремим вікном, а не всередині редактора
const CHROME = { win32: 'chrome', darwin: 'google chrome' }[process.platform] ?? 'google-chrome';

export default defineConfig(({ command }) => {
  if (command === 'serve') process.env.BROWSER = CHROME;
  return {
    define: {
      [command === 'serve' ? 'global' : '_global']: {},
    },
    root: 'src',
    server: { open: true }, // npm run dev одразу відкриває сайт
    preview: { open: true },
    build: {
      sourcemap: true,
      rollupOptions: {
        input: glob.sync('./src/*.html'),
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              return 'vendor';
            }
          },
          entryFileNames: 'commonHelpers.js',
        },
      },
      outDir: '../dist',
    },
    plugins: [injectHTML(), FullReload(['./src/**/**.html'])],
  };
});
