import { defineConfig } from '@rsbuild/core';
import { pluginLess } from  '@rsbuild/plugin-less'
import { pluginReact } from '@rsbuild/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [pluginReact(), pluginLess({
    lessLoaderOptions: {
      lessOptions: {
        javascriptEnabled: true,
        modifyVars:{
          '@primary-color': '#1DA57A',
          '@link-color': '#1DA57A',
          '@border-radius-base': '2px',
        }
      }
    }
  })],
  html: {
    title: 'react19',
    favicon: './public/favicon.png'
  },
  source: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  server: {
    // base: process.env.RSBUILD_APP_BASE_URL || '/',
    host: '0.0.0.0',
    port: 8888,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8787',
        changeOrigin: true,
        pathRewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  output: {
    distPath: {
      root: 'dist',
      js: 'static/js',
      css: 'static/css',
      assets: 'static/assets'
    },
    cleanDistPath: true
  },
  performance: {
    chunkSplit:{
      strategy: 'split-by-experience'
    }
  }
});
