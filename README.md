# Webpack 完整学习教程

> 基于 Webpack 官方指南创建的系统学习项目 - **18 章完整版**

## 📚 完整目录

```
std_webpack/
├── 01-getting-started/          # 第1章：入门
├── 02-asset-management/         # 第2章：资源管理
├── 03-output-management/        # 第3章：输出管理
├── 04-development/              # 第4章：开发环境
├── 05-production/               # 第5章：生产环境
├── 06-code-splitting/           # 第6章：代码分割
├── 07-caching/                  # 第7章：缓存优化
├── 08-tree-shaking/             # 第8章：摇树优化
├── 09-lazy-loading/             # 第9章：懒加载
├── 10-authoring-libraries/      # 第10章：创建库
├── 11-environment-variables/    # 第11章：环境变量
├── 12-shimming/                 # 第12章：垫片
├── 13-typescript/               # 第13章：TypeScript
├── 14-pwa/                      # 第14章：PWA
├── 15-hot-module-replacement/   # 第15章：热模块替换
├── 16-build-performance/        # 第16章：构建性能
├── 17-module-federation/        # 第17章：模块联邦
├── 18-web-workers/              # 第18章：Web Workers
├── README.md                    # 本文件
├── QUICK_START.md              # 快速开始指南
└── .gitignore                   # Git 忽略配置
```

## 🎯 学习路径图

```
📖 基础篇 (第1-3章)
   ├─ 01. Getting Started      - Webpack 入门，Entry & Output
   ├─ 02. Asset Management     - 加载 CSS、图片、字体
   └─ 03. Output Management    - 多入口、插件使用
            ↓
🛠️ 开发篇 (第4-5章)
   ├─ 04. Development          - Source Maps、Dev Server
   └─ 05. Production           - 环境分离、优化配置
            ↓
⚡ 优化篇 (第6-9章)
   ├─ 06. Code Splitting       - 代码分割、SplitChunks
   ├─ 07. Caching              - contenthash、持久化缓存
   ├─ 08. Tree Shaking         - 移除死代码、sideEffects
   └─ 09. Lazy Loading         - 懒加载、Prefetch/Preload
            ↓
🚀 高级篇 (第10-18章)
   ├─ 10. Authoring Libraries  - 创建 UMD 库、发布 npm
   ├─ 11. Environment Variables- DefinePlugin、.env 文件
   ├─ 12. Shimming             - 兼容老代码、ProvidePlugin
   ├─ 13. TypeScript           - ts-loader、类型检查
   ├─ 14. PWA                  - Service Worker、离线支持
   ├─ 15. Hot Module Replacement- HMR、保持状态
   ├─ 16. Build Performance    - 构建优化、缓存策略
   ├─ 17. Module Federation    - 微前端、模块共享
   └─ 18. Web Workers          - 多线程、性能优化
```

## 📖 章节详细说明

### 基础篇

#### 第1章：Getting Started - 入门
```bash
cd 01-getting-started && npm install && npm run build
```
**学习内容**：
- ✅ Entry（入口）和 Output（输出）配置
- ✅ 使用 npm scripts 运行 Webpack
- ✅ 打包第一个项目

**核心概念**：Entry, Output, Bundle

---

#### 第2章：Asset Management - 资源管理
```bash
cd 02-asset-management && npm install && npm run build
```
**学习内容**：
- ✅ 加载 CSS 文件（css-loader, style-loader）
- ✅ 加载图片和字体（asset/resource）
- ✅ Loader 机制和配置

**核心概念**：Loaders, Module Rules, Asset Modules

**注意**：需要准备 `icon.png` 和字体文件，或查看 src/ 目录下的说明文件

---

#### 第3章：Output Management - 输出管理
```bash
cd 03-output-management && npm install && npm run build
```
**学习内容**：
- ✅ 多入口配置
- ✅ HtmlWebpackPlugin 自动生成 HTML
- ✅ 清理输出目录（output.clean）

**核心概念**：Multiple Entries, Plugins, Dynamic Output Names

---

### 开发篇

#### 第4章：Development - 开发环境
```bash
cd 04-development && npm install && npm start
```
**学习内容**：
- ✅ Source Maps 调试源码
- ✅ Watch Mode 自动编译
- ✅ webpack-dev-server 热更新
- ✅ Runtime Chunk 分离

**核心概念**：devtool, devServer, Watch Mode

**提示**：访问 http://localhost:8080 查看效果

---

#### 第5章：Production - 生产环境
```bash
cd 05-production && npm install && npm run build
```
**学习内容**：
- ✅ 配置分离（common/dev/prod）
- ✅ webpack-merge 合并配置
- ✅ 生产环境优化（压缩、Tree Shaking）
- ✅ 环境变量使用

**核心概念**：Mode, webpack-merge, DefinePlugin

---

### 优化篇

#### 第6章：Code Splitting - 代码分割
```bash
cd 06-code-splitting && npm install && npm start
```
**学习内容**：
- ✅ 入口点分割
- ✅ SplitChunks 防止重复
- ✅ 动态导入（import()）
- ✅ Magic Comments（webpackChunkName）

**核心概念**：Dynamic Import, SplitChunksPlugin

**效果**：打开 Network 面板查看按需加载

---

#### 第7章：Caching - 缓存优化
```bash
cd 07-caching && npm install && npm run build
```
**学习内容**：
- ✅ contenthash 实现持久化缓存
- ✅ Runtime Chunk 分离
- ✅ Module IDs 优化（deterministic）
- ✅ Vendor Bundle 提取

**核心概念**：Contenthash, Long-term Caching

**验证**：修改代码后重新构建，对比 hash 变化

---

#### 第8章：Tree Shaking - 摇树优化
```bash
cd 08-tree-shaking && npm install && npm run build
```
**学习内容**：
- ✅ 移除未使用的代码
- ✅ sideEffects 配置
- ✅ usedExports 优化
- ✅ ES6 模块语法要求

**核心概念**：Dead Code Elimination, sideEffects

**验证**：查看打包后的代码，未使用的函数被移除

---

#### 第9章：Lazy Loading - 懒加载
```bash
cd 09-lazy-loading && npm install && npm start
```
**学习内容**：
- ✅ 动态 import() 语法
- ✅ webpackPrefetch 预取
- ✅ webpackPreload 预加载
- ✅ 按需加载策略

**核心概念**：Dynamic Import, Prefetch, Preload

**测试**：点击按钮观察模块的动态加载

---

### 高级篇

#### 第10章：Authoring Libraries - 创建库
```bash
cd 10-authoring-libraries && npm install && npm run build
```
**学习内容**：
- ✅ UMD 模块格式
- ✅ Externals 配置
- ✅ 库的 output 配置
- ✅ 发布到 npm

**核心概念**：Library Target, UMD, Externals

**用途**：创建可复用的 JavaScript 库

---

#### 第11章：Environment Variables - 环境变量
```bash
cd 11-environment-variables && npm install && npm run build:prod
```
**学习内容**：
- ✅ DefinePlugin 定义变量
- ✅ dotenv-webpack 加载 .env 文件
- ✅ 命令行传递参数（--env）
- ✅ 多环境配置

**核心概念**：DefinePlugin, dotenv, Environment

**测试**：运行 `npm run build:dev` 和 `npm run build:prod` 对比

---

#### 第12章：Shimming - 垫片
```bash
cd 12-shimming && npm install && npm run build
```
**学习内容**：
- ✅ ProvidePlugin 自动加载模块
- ✅ 兼容老旧代码
- ✅ imports-loader 和 exports-loader
- ✅ 处理全局变量

**核心概念**：ProvidePlugin, Shimming, Global Variables

**用途**：兼容不支持模块化的老代码

---

#### 第13章：TypeScript - TypeScript 集成
```bash
cd 13-typescript && npm install && npm start
```
**学习内容**：
- ✅ ts-loader 配置
- ✅ tsconfig.json 配置
- ✅ Source Maps 调试
- ✅ 类型检查和声明文件

**核心概念**：ts-loader, tsconfig, Type Checking

**提示**：访问 http://localhost:8080 查看 TS 编译效果

---

#### 第14章：Progressive Web Application - PWA
```bash
cd 14-pwa && npm install && npm run build && npm run serve
```
**学习内容**：
- ✅ Workbox 生成 Service Worker
- ✅ 缓存策略（CacheFirst, NetworkFirst）
- ✅ 离线支持
- ✅ 添加到主屏幕

**核心概念**：Service Worker, Workbox, Manifest

**测试**：
1. 构建项目
2. 运行 `npm run serve`
3. Chrome DevTools > Application 查看 Service Worker
4. Network 选择 Offline 测试离线功能

---

#### 第15章：Hot Module Replacement - 热模块替换
```bash
cd 15-hot-module-replacement && npm install && npm start
```
**学习内容**：
- ✅ HMR 配置和启用
- ✅ module.hot API 使用
- ✅ 保持应用状态
- ✅ CSS 热更新

**核心概念**：HMR, module.hot, Live Reload

**测试**：
1. 启动开发服务器
2. 修改 print.js 或 style.css
3. 观察页面无刷新更新

---

#### 第16章：Build Performance - 构建性能优化
```bash
cd 16-build-performance && npm install && npm run build
```
**学习内容**：
- ✅ 文件系统缓存（cache.type: 'filesystem'）
- ✅ 多线程构建（thread-loader）
- ✅ 优化 resolve 配置
- ✅ 性能分析工具（speed-measure-webpack-plugin）

**核心概念**：Cache, Performance, Optimization

**验证**：对比首次构建和二次构建的时间差异

---

#### 第17章：Module Federation - 模块联邦
```bash
cd 17-module-federation && npm install
npm run start:remote  # 终端1: 启动 Remote (3002)
npm run start:host    # 终端2: 启动 Host (3001)
```
**学习内容**：
- ✅ ModuleFederationPlugin 配置
- ✅ 暴露和消费远程模块（exposes/remotes）
- ✅ 共享依赖（shared）
- ✅ 微前端架构实现

**核心概念**：Module Federation, Micro-frontends, Remote Entry

**测试**：
1. 先启动 Remote 应用 (端口 3002)
2. 再启动 Host 应用 (端口 3001)
3. Host 会动态加载 Remote 的组件
4. 修改 Remote 代码，Host 会实时更新

---

#### 第18章：Web Workers - Web 工作线程
```bash
cd 18-web-workers && npm install && npm start
```
**学习内容**：
- ✅ worker-loader 配置
- ✅ 主线程与 Worker 通信（postMessage）
- ✅ Transferable Objects（零拷贝传输）
- ✅ 不阻塞 UI 的重计算

**核心概念**：Web Workers, Multi-threading, Background Processing

**测试**：
1. 点击 "Start Heavy Computation" 按钮
2. 观察主线程计数器继续更新（UI 不阻塞）
3. Worker 在后台完成计算后显示结果
4. 点击 "Stop Worker" 终止计算

---

## ⚡ 快速开始

### 方式 1：按顺序学习（推荐）

```bash
# 从第1章开始
cd D:\code\std_webpack\01-getting-started
npm install
npm run build
```

### 方式 2：直接跳到感兴趣的章节

```bash
# 例如：学习 TypeScript 集成
cd D:\code\std_webpack\13-typescript
npm install
npm start
```

### 方式 3：查看快速开始指南

```
📄 QUICK_START.md - 详细的快速开始手册
```

## 🛠️ 核心概念汇总

### 基础概念
- **Entry**: 打包入口
- **Output**: 输出配置
- **Loaders**: 转换器（处理非 JS 文件）
- **Plugins**: 插件（扩展功能）
- **Mode**: 模式（development/production）

### 高级概念
- **Code Splitting**: 代码分割
- **Tree Shaking**: 死代码消除
- **HMR**: 热模块替换
- **Source Maps**: 源码映射
- **Chunk**: 代码块
- **Bundle**: 打包文件

### 优化概念
- **Cache**: 缓存优化
- **Lazy Loading**: 懒加载
- **Prefetch/Preload**: 预加载
- **SplitChunks**: 分块策略
- **Content Hash**: 内容哈希

## 📊 学习进度追踪

- [ ] 第1章：Getting Started
- [ ] 第2章：Asset Management
- [ ] 第3章：Output Management
- [ ] 第4章：Development
- [ ] 第5章：Production
- [ ] 第6章：Code Splitting
- [ ] 第7章：Caching
- [ ] 第8章：Tree Shaking
- [ ] 第9章：Lazy Loading
- [ ] 第10章：Authoring Libraries
- [ ] 第11章：Environment Variables
- [ ] 第12章：Shimming
- [ ] 第13章：TypeScript
- [ ] 第14章：PWA
- [ ] 第15章：Hot Module Replacement
- [ ] 第16章：Build Performance
- [ ] 第17章：Module Federation
- [ ] 第18章：Web Workers

## 🔧 常用命令

```bash
# 基本命令
webpack                    # 构建
webpack --watch            # 监听模式
webpack serve              # 开发服务器

# 环境指定
webpack --mode development
webpack --mode production

# 配置文件
webpack --config webpack.config.js
webpack --env goal=production

# 常用 npm scripts
npm run build              # 构建
npm start                  # 开发服务器
npm run watch              # 监听模式
```

## 📦 常用 Loader

| Loader | 用途 | 安装 |
|--------|------|------|
| babel-loader | 转译 ES6+ | `npm i -D babel-loader @babel/core` |
| ts-loader | 编译 TypeScript | `npm i -D ts-loader typescript` |
| css-loader | 解析 CSS | `npm i -D css-loader` |
| style-loader | 注入 CSS | `npm i -D style-loader` |
| sass-loader | 编译 Sass | `npm i -D sass-loader sass` |
| less-loader | 编译 Less | `npm i -D less-loader less` |
| postcss-loader | PostCSS 处理 | `npm i -D postcss-loader postcss` |
| vue-loader | 编译 Vue | `npm i -D vue-loader` |

## 🔌 常用 Plugin

| Plugin | 用途 | 安装 |
|--------|------|------|
| HtmlWebpackPlugin | 生成 HTML | `npm i -D html-webpack-plugin` |
| MiniCssExtractPlugin | 提取 CSS | `npm i -D mini-css-extract-plugin` |
| CleanWebpackPlugin | 清理目录 | `npm i -D clean-webpack-plugin` |
| CopyWebpackPlugin | 复制文件 | `npm i -D copy-webpack-plugin` |
| DefinePlugin | 定义变量 | Webpack 内置 |
| ProvidePlugin | 自动加载模块 | Webpack 内置 |
| WorkboxPlugin | Service Worker | `npm i -D workbox-webpack-plugin` |

## 🎓 学习建议

### 新手路线
1. ✅ 完成第 1-3 章（基础篇）
2. ✅ 完成第 4-5 章（开发篇）
3. ✅ 实践：创建一个小项目

### 进阶路线
1. ✅ 完成第 6-9 章（优化篇）
2. ✅ 理解性能优化技巧
3. ✅ 实践：优化现有项目

### 高级路线
1. ✅ 完成第 10-18 章（高级篇）
2. ✅ 深入理解 Webpack 原理
3. ✅ 实践：开发自定义 Plugin/Loader
4. ✅ 掌握微前端和性能优化

## 💡 实用技巧

### 1. 加速构建
```javascript
// webpack.config.js
module.exports = {
  cache: { type: 'filesystem' },  // 文件系统缓存
  optimization: {
    moduleIds: 'deterministic',
  },
};
```

### 2. 分析 Bundle
```bash
npm install --save-dev webpack-bundle-analyzer
```

### 3. 多核构建
```bash
npm install --save-dev thread-loader
```

### 4. DLL 预编译
用于开发环境加速第三方库编译。

## 🔗 相关资源

### 官方资源
- **官方文档**：https://webpack.js.org/
- **中文文档**：https://webpack.docschina.org/
- **GitHub**：https://github.com/webpack/webpack
- **官方示例**：https://github.com/webpack/webpack/tree/main/examples

### 社区资源
- **Awesome Webpack**：https://github.com/webpack-contrib/awesome-webpack
- **Webpack Academy**：https://webpack.academy/
- **配置生成器**：https://createapp.dev/webpack
- **Bundle 分析**：https://bundlephobia.com/

### 学习工具
- **webpack-bundle-analyzer** - 可视化分析
- **Lighthouse** - 性能审计
- **source-map-explorer** - 源码分析
- **webpack-dashboard** - 构建仪表板

## 🤝 贡献

发现问题或有改进建议？欢迎提交 Issue 或 Pull Request！

## 📄 许可

MIT License

---

## ❓ 常见问题

### Q: 安装依赖很慢？
```bash
# 使用淘宝镜像
npm config set registry https://registry.npmmirror.com

# 或使用 pnpm/yarn
npm install -g pnpm
pnpm install
```

### Q: 找不到 webpack 命令？
```bash
# 确保在项目目录中
cd 01-getting-started

# 确保已安装依赖
npm install

# 使用 npx
npx webpack
```

### Q: 端口被占用？
修改 `webpack.config.js` 中的 `devServer.port`

### Q: 构建报错？
1. 检查 Node.js 版本（建议 v14+）
2. 删除 `node_modules` 和 `package-lock.json`
3. 重新 `npm install`

---

**🎉 开始你的 Webpack 学习之旅吧！**

> 💡 提示：建议按顺序学习，每章都包含完整的代码示例和详细说明。
