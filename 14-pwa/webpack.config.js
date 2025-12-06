const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const WorkboxPlugin = require('workbox-webpack-plugin');

module.exports = {
  mode: 'production',
  entry: './src/index.js',
  output: {
    filename: '[name].[contenthash].js',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
  },
  plugins: [
    new HtmlWebpackPlugin({
      title: 'Progressive Web Application',
      meta: {
        viewport: 'width=device-width, initial-scale=1',
        description: 'A Progressive Web App built with Webpack',
        'theme-color': '#4285f4',
      },
    }),
    // Workbox Plugin: 生成 Service Worker
    new WorkboxPlugin.GenerateSW({
      // 这些选项帮助快速启用 ServiceWorker
      // 不允许遗留任何"旧的" ServiceWorker
      clientsClaim: true,
      skipWaiting: true,
      // 预缓存策略
      runtimeCaching: [
        {
          urlPattern: /\.(?:png|jpg|jpeg|svg|gif)$/,
          handler: 'CacheFirst',
          options: {
            cacheName: 'images',
            expiration: {
              maxEntries: 10,
              maxAgeSeconds: 30 * 24 * 60 * 60, // 30 天
            },
          },
        },
        {
          urlPattern: /^https:\/\/api\.example\.com/,
          handler: 'NetworkFirst',
          options: {
            cacheName: 'api',
            networkTimeoutSeconds: 10,
            expiration: {
              maxEntries: 5,
              maxAgeSeconds: 5 * 60, // 5 分钟
            },
          },
        },
      ],
    }),
  ],
};
