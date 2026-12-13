import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dankehidayat.my.id',
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
