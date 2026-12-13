import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

/**
 * Offline single-file HTML build (`file://` friendly, zero CORS / zero external network requests).
 * Swaps `@fontsource/*` imports to empty stubs so the standalone HTML stays fast & crisp (~350-550 KB)
 * using local editorial serif/sans/mono system font stacks.
 */
function stubFontsourcePlugin(): Plugin {
  return {
    name: 'stub-fontsource-offline',
    enforce: 'pre',
    resolveId(source) {
      if (source.startsWith('@fontsource/')) {
        return '\0empty-fontsource';
      }
      return null;
    },
    load(id) {
      if (id === '\0empty-fontsource') {
        return '/* offline build uses system editorial font stack */';
      }
      return null;
    },
  };
}

export default defineConfig({
  base: './',
  define: {
    __OFFLINE_BUILD__: JSON.stringify(true),
  },
  plugins: [
    stubFontsourcePlugin(),
    react(),
    viteSingleFile({
      removeViteModuleLoader: true,
      useRecommendedBuildConfig: true,
    }),
  ],
  build: {
    outDir: 'dist-offline',
    target: 'es2022',
    assetsInlineLimit: 100_000_000,
    cssCodeSplit: false,
    modulePreload: false,
  },
});
