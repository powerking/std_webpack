# 第16章：Build Performance - 构建性能优化

## 学习目标
- 理解影响构建速度的因素
- 掌握各种构建优化技巧
- 使用缓存加速构建
- 测量和分析构建性能

## 构建性能优化策略

### 1. 使用最新版本

```bash
# 升级到最新版本
npm update webpack webpack-cli

# 使用 Node.js 最新 LTS 版本
node -v  # 建议 v16+
```

**效果**：每个新版本都包含性能改进

---

### 2. 文件系统缓存

```javascript
cache: {
  type: 'filesystem',  // 使用文件系统缓存
  cacheDirectory: path.resolve(__dirname, '.webpack_cache'),
}
```

**效果**：
- 首次构建：30秒
- 二次构建：3秒（快10倍）

---

### 3. 减少 Loader 范围

```javascript
module: {
  rules: [
    {
      test: /\.js$/,
      include: path.resolve(__dirname, 'src'),  // 只处理 src
      exclude: /node_modules/,                  // 排除 node_modules
    },
  ],
}
```

---

### 4. 跳过不必要的解析

```javascript
module: {
  noParse: /lodash|jquery/,  // 跳过解析这些库
}
```

**适用**：已知没有依赖的大型库

---

### 5. resolve 优化

```javascript
resolve: {
  extensions: ['.js'],            // 减少扩展名
  modules: ['node_modules'],      // 指定模块目录
  alias: {
    '@': path.resolve('src'),     // 使用别名
  },
  symlinks: false,                 // 禁用符号链接
}
```

---

### 6. 多线程构建

#### thread-loader

```bash
npm install --save-dev thread-loader
```

```javascript
module: {
  rules: [
    {
      test: /\.js$/,
      use: [
        {
          loader: 'thread-loader',
          options: { workers: 2 }
        },
        'babel-loader',
      ],
    },
  ],
}
```

**注意**：
- 只用于耗时的 loader
- 小项目可能反而变慢

---

### 7. DLL Plugin（已过时，但了解概念）

预编译不常变化的库：

```javascript
// webpack.dll.config.js
module.exports = {
  entry: {
    vendor: ['react', 'react-dom', 'lodash']
  },
  output: {
    filename: '[name].dll.js',
    library: '[name]_library'
  },
  plugins: [
    new webpack.DllPlugin({
      name: '[name]_library',
      path: path.resolve(__dirname, 'dll/[name]-manifest.json')
    })
  ]
};
```

**现代替代**：使用 `cache.type: 'filesystem'`

---

### 8. 外部化依赖（Externals）

```javascript
externals: {
  'react': 'React',
  'react-dom': 'ReactDOM',
}
```

从 CDN 加载，不打包。

---

### 9. 开发环境优化

```javascript
module.exports = {
  mode: 'development',

  // 快速的 source map
  devtool: 'eval-cheap-module-source-map',

  // 不压缩
  optimization: {
    minimize: false,
  },

  // 只输出错误
  stats: 'errors-only',
};
```

---

### 10. 生产环境优化

```javascript
module.exports = {
  mode: 'production',

  // 不生成 source map（或生成外部文件）
  devtool: false,

  // 持久化缓存
  cache: {
    type: 'filesystem',
  },

  // 优化模块 ID
  optimization: {
    moduleIds: 'deterministic',
  },
};
```

---

## 测量工具

### 1. speed-measure-webpack-plugin

测量每个 plugin 和 loader 的耗时：

```bash
npm install --save-dev speed-measure-webpack-plugin
```

```javascript
const SpeedMeasurePlugin = require('speed-measure-webpack-plugin');
const smp = new SpeedMeasurePlugin();

module.exports = smp.wrap({
  // webpack 配置
});
```

**输出示例**：
```
SMP  ⏱
General output time took 12.34 secs

 SMP  ⏱  Plugins
HtmlWebpackPlugin took 0.5 secs
MiniCssExtractPlugin took 1.2 secs

 SMP  ⏱  Loaders
babel-loader took 8.1 secs
  module count = 250
css-loader took 2.3 secs
  module count = 15
```

---

### 2. webpack-bundle-analyzer

分析 bundle 体积：

```bash
npm install --save-dev webpack-bundle-analyzer
```

```javascript
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

plugins: [
  new BundleAnalyzerPlugin({
    analyzerMode: 'static',  // 生成 HTML 文件
  })
]
```

---

### 3. 内置性能分析

```bash
# 生成性能分析文件
webpack --profile --json > stats.json

# 上传到 https://webpack.github.io/analyse/
```

---

## 运行示例

```bash
cd D:\code\std_webpack\16-build-performance
npm install

# 普通构建
npm run build

# 使用缓存构建（第二次会很快）
npm run build:fast
npm run build:fast  # 再次运行，明显更快

# Bundle 分析
npm run build:analyze
```

---

## 性能对比

### 优化前
```
Time: 45000ms
Bundle size: 2.5MB
```

### 优化后
```
首次构建: 30000ms
二次构建: 3000ms（缓存）
Bundle size: 800KB（Tree Shaking + 压缩）
```

---

## 最佳实践清单

### 开发环境
- [x] 使用 `eval-cheap-module-source-map`
- [x] 启用 HMR
- [x] 不压缩代码
- [x] 使用文件系统缓存
- [x] 减少 loader 范围

### 生产环境
- [x] 不生成 source map（或外部文件）
- [x] 启用压缩和优化
- [x] 使用 contenthash
- [x] Tree Shaking
- [x] Code Splitting

### 通用
- [x] 升级到最新版本
- [x] 使用 `cache.type: 'filesystem'`
- [x] 减少 resolve.extensions
- [x] 使用 include/exclude
- [x] 使用 noParse
- [x] 定期清理 node_modules

---

## 常见问题

### Q: 为什么第一次构建还是很慢？
A: 第一次构建需要建立缓存，第二次会快很多。

### Q: thread-loader 反而变慢？
A: thread-loader 有启动开销，只用于耗时的任务。

### Q: 如何清理缓存？
```bash
rm -rf .webpack_cache node_modules/.cache
```

### Q: 监听模式下构建慢？
```javascript
watchOptions: {
  ignored: /node_modules/,  // 忽略 node_modules
  aggregateTimeout: 300,    // 延迟构建
}
```

---

## 终极优化方案

### 1. Vite / Turbopack
考虑使用新一代构建工具：
- **Vite**: ESM + esbuild
- **Turbopack**: Rust 编写

### 2. ESBuild Loader
```bash
npm install --save-dev esbuild-loader
```

替代 babel-loader，速度提升 10-100 倍。

---

## 总结

构建性能优化的关键：
- 🚀 使用文件系统缓存
- 📦 减少处理范围（include/exclude）
- 🎯 优化 resolve 配置
- 🔧 使用性能分析工具
- ⚡ 开发/生产环境分离
- 📊 定期分析 bundle 体积
