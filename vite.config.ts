import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// 静的ファイルのみで動作する SPA 構成。バックエンド／DB は不要。
export default defineConfig({
  plugins: [react()],
  // GitHub Pages 等のサブパス配信でも動くよう相対パスで出力する
  base: './',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // 最新の Dart Sass API を使用（レガシー JS API の非推奨警告を回避）
        api: 'modern-compiler',
      },
    },
  },
});
