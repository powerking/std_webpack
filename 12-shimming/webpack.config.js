const path = require('path');
const webpack = require('webpack');

module.exports = {
  mode: 'development',
  entry: './src/index.js',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
  },
  module: {
    rules: [
      {
        test: require.resolve('./src/globals.js'),
        use: 'exports-loader?type=commonjs&exports=file,multiple|helpers.parse|parse',
      },
    ],
  },
  plugins: [
    // ProvidePlugin: 自动加载模块
    new webpack.ProvidePlugin({
      _: 'lodash',           // 遇到 _ 自动 import lodash
      join: ['lodash', 'join'],  // 遇到 join 自动 import { join } from 'lodash'
    }),
  ],
};
