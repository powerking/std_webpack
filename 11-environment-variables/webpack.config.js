const path = require('path');
const webpack = require('webpack');
const Dotenv = require('dotenv-webpack');

module.exports = (env) => {
  // env 参数来自命令行 --env 参数
  console.log('Environment:', env);

  const isProduction = env.goal === 'production';

  return {
    mode: isProduction ? 'production' : 'development',
    entry: './src/index.js',
    output: {
      filename: 'bundle.js',
      path: path.resolve(__dirname, 'dist'),
    },
    plugins: [
      // 方式1：使用 DefinePlugin 定义环境变量
      new webpack.DefinePlugin({
        'process.env.NODE_ENV': JSON.stringify(env.goal || 'development'),
        'process.env.API_URL': JSON.stringify(
          isProduction
            ? 'https://api.production.com'
            : 'https://api.development.com'
        ),
        'process.env.VERSION': JSON.stringify('1.0.0'),
        PRODUCTION: JSON.stringify(isProduction),
        DEBUG_MODE: JSON.stringify(!isProduction),
      }),

      // 方式2：使用 dotenv-webpack 从 .env 文件加载
      new Dotenv({
        path: `./.env.${env.goal || 'development'}`,
        safe: true,   // 加载 .env.example
        systemvars: true,  // 加载系统环境变量
      }),
    ],
  };
};
