const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;

module.exports = {
  mode: 'development',
  entry: './src/remote/index.js',

  output: {
    publicPath: 'http://localhost:3002/',
  },

  devServer: {
    port: 3002,
    hot: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },

  plugins: [
    new ModuleFederationPlugin({
      name: 'remote',
      filename: 'remoteEntry.js',

      // 暴露的模块
      exposes: {
        './Button': './src/remote/Button.js',
        './utils': './src/remote/utils.js',
      },

      // 共享依赖
      shared: {
        lodash: {
          singleton: true,
          requiredVersion: '^4.17.0',
        },
      },
    }),

    new HtmlWebpackPlugin({
      template: './src/remote/index.html',
      title: 'Remote Application',
    }),
  ],
};
