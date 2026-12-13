import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Strips legacy `.woff` (v1) AND unused non-Latin (cyrillic/greek/vietnamese) font subsets
 * emitted by `@fontsource/*`, keeping only `latin` + `latin-ext` `.woff2` files (~55% smaller dist!).
 */
function pruneUnusedFontsPlugin(): Plugin {
  const UNUSED_SUBSET_RE = /-(?:cyrillic|cyrillic-ext|greek|greek-ext|vietnamese)-/;
  return {
    name: 'prune-unused-fonts',
    apply: 'build',
    generateBundle(_options, bundle) {
      const removedNames = new Set<string>();
      for (const fileName of Object.keys(bundle)) {
        if (fileName.endsWith('.woff') || (fileName.endsWith('.woff2') && UNUSED_SUBSET_RE.test(fileName))) {
          removedNames.add(fileName.split('/').pop() ?? fileName);
          delete bundle[fileName];
        }
      }
      if (removedNames.size === 0) return;

      for (const item of Object.values(bundle)) {
        if (item.type === 'asset' && item.fileName.endsWith('.css') && typeof item.source === 'string') {
          let css = item.source;
          // Drop @font-face blocks referencing removed subsets
          css = css.replace(/@font-face\{[^}]*\}/g, (block) => {
            for (const name of removedNames) {
              if (name.endsWith('.woff2') && block.includes(name)) return '';
            }
            return block.replace(/,\s*url\([^)]+\.woff\)\s*format\((["'])woff\1\)/g, '');
          });
          item.source = css;
        }
      }
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  define: {
    __OFFLINE_BUILD__: JSON.stringify(false),
  },
  plugins: [react(), pruneUnusedFontsPlugin()],
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const p = id.replaceAll('\\', '/');
          if (p.includes('/node_modules/')) return 'vendor';
          if (p.includes('/src/data/')) return 'question-bank';
        },
      },
    },
  },
});
