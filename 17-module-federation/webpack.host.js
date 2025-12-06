const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;

module.exports = {
  mode: 'development',
  entry: './src/host/index.js',

  output: {
    publicPath: 'http://localhost:3001/',
  },

  devServer: {
    port: 3001,
    hot: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },

  plugins: [
    new ModuleFederationPlugin({
      name: 'host',
      filename: 'remoteEntry.js',

      // 暴露的模块
      exposes: {
        './Header': './src/host/Header.js',
      },

      // 消费远程模块
      remotes: {
        remote: 'remote@http://localhost:3002/remoteEntry.js',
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
      template: './src/host/index.html',
      title: 'Host Application',
    }),
  ],
};
