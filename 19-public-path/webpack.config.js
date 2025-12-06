const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = (env) => {
  // 根据环境动态设置 publicPath
  const publicPath = env && env.cdn
    ? env.cdn
    : '/assets/';

  return {
    mode: 'production',
    entry: './src/index.js',

    output: {
      filename: '[name].[contenthash:8].js',
      path: path.resolve(__dirname, 'dist'),
      // 设置公共路径
      publicPath: publicPath,
      clean: true,
    },

    module: {
      rules: [
        {
          test: /\.(png|jpg|gif)$/,
          type: 'asset/resource',
          generator: {
            filename: 'images/[name].[hash:8][ext]'
          }
        },
      ],
    },

    plugins: [
      new HtmlWebpackPlugin({
        title: 'Public Path Demo',
      }),
    ],
  };
};
