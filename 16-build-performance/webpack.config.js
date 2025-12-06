const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const SpeedMeasurePlugin = require('speed-measure-webpack-plugin');

const smp = new SpeedMeasurePlugin();

module.exports = (env) => {
  const config = {
    mode: 'production',
    entry: './src/index.js',

    output: {
      filename: '[name].[contenthash:8].js',
      path: path.resolve(__dirname, 'dist'),
      clean: true,
    },

    // 1. 缓存优化
    cache: {
      type: 'filesystem',  // 使用文件系统缓存
      cacheDirectory: path.resolve(__dirname, '.webpack_cache'),
      buildDependencies: {
        config: [__filename],  // 配置文件变化时重建缓存
      },
    },

    // 2. 模块解析优化
    resolve: {
      extensions: ['.js', '.json'],
      modules: [path.resolve(__dirname, 'node_modules')],
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
      // 减少解析步骤
      symlinks: false,
    },

    // 3. 模块规则优化
    module: {
      rules: [
        {
          test: /\.js$/,
          include: path.resolve(__dirname, 'src'),  // 只处理 src 目录
          exclude: /node_modules/,
          use: [
            // 多线程构建
            {
              loader: 'thread-loader',
              options: {
                workers: 2,  // 工作线程数
              },
            },
            // 缓存 loader 结果
            'cache-loader',
          ],
        },
      ],
      // 跳过解析已知无依赖的库
      noParse: /lodash/,
    },

    // 4. 优化配置
    optimization: {
      moduleIds: 'deterministic',
      runtimeChunk: 'single',
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            priority: 10,
          },
        },
      },
      // 只在生产环境最小化
      minimize: env && env.analyze ? false : true,
    },

    // 5. 插件
    plugins: [
      new HtmlWebpackPlugin({
        title: 'Build Performance',
      }),
      // 可选：Bundle 分析
      ...(env && env.analyze ? [new BundleAnalyzerPlugin()] : []),
    ],

    // 6. 开发服务器优化
    devServer: {
      hot: true,
      liveReload: false,  // 禁用 live reload，只用 HMR
    },

    // 7. 性能提示
    performance: {
      maxEntrypointSize: 512000,
      maxAssetSize: 512000,
      hints: 'warning',
    },

    // 8. 统计信息
    stats: {
      colors: true,
      modules: false,
      children: false,
      chunks: false,
      chunkModules: false,
    },
  };

  // 使用 speed-measure-plugin 包装（测量构建时间）
  return env && env.measure ? smp.wrap(config) : config;
};
