# Webpack 学习快速开始

## 📚 学习路径

```
01-getting-started     → 02-asset-management   → 03-output-management
     (入门)                  (资源管理)               (输出管理)
        ↓                        ↓                        ↓
04-development        → 05-production         → 06-code-splitting
   (开发环境)               (生产环境)               (代码分割)
        ↓                        ↓                        ↓
07-caching            → 08-tree-shaking
   (缓存优化)               (摇树优化)
```

## ⚡ 快速开始

### 任选一个章节开始

```bash
# 进入任意章节目录
cd D:\code\std_webpack\01-getting-started

# 安装依赖
npm install

# 构建项目
npm run build

# 如果该章节支持开发服务器
npm start
```

## 📖 各章节快速查阅

### 第1章：Getting Started
```bash
cd 01-getting-started
npm install && npm run build
# 打开 dist/index.html
```
**学习重点**：Entry, Output, 基础配置

---

### 第2章：Asset Management
```bash
cd 02-asset-management
npm install && npm run build
# 打开 dist/index.html
```
**学习重点**：CSS Loader, 图片加载, 字体加载

**注意**：需要准备图片和字体文件，或查看 `src/` 目录下的说明文件

---

### 第3章：Output Management
```bash
cd 03-output-management
npm install && npm run build
# 打开 dist/index.html
```
**学习重点**：多入口, HtmlWebpackPlugin, 清理 dist

---

### 第4章：Development
```bash
cd 04-development
npm install && npm start
# 自动打开 http://localhost:8080
```
**学习重点**：Source Maps, Watch Mode, Dev Server

---

### 第5章：Production
```bash
cd 05-production
npm install

# 开发模式
npm start

# 生产构建
npm run build
```
**学习重点**：配置分离, webpack-merge, 环境优化

---

### 第6章：Code Splitting
```bash
cd 06-code-splitting
npm install && npm start
# 打开浏览器控制台查看动态加载
```
**学习重点**：代码分割, 懒加载, SplitChunks

---

### 第7章：Caching
```bash
cd 07-caching
npm install && npm run build
# 查看 dist/ 目录的文件名 hash
```
**学习重点**：contenthash, runtime 提取, 持久化缓存

---

### 第8章：Tree Shaking
```bash
cd 08-tree-shaking
npm install && npm run build
# 打开 dist/bundle.js 验证死代码移除
```
**学习重点**：移除未使用代码, sideEffects, 体积优化

---

## 🎯 学习建议

### 初学者（第1-3章）
1. 从第1章开始，理解基本概念
2. 每章都要实际运行代码
3. 修改配置，观察效果
4. 阅读每章的 README.md

### 进阶学习（第4-5章）
1. 理解开发和生产环境的区别
2. 学习如何调试 Webpack 项目
3. 掌握配置分离技巧

### 性能优化（第6-8章）
1. 学习代码分割减小首屏体积
2. 掌握缓存策略
3. 使用 Tree Shaking 优化体积

## 🛠️ 常见问题

### Q: 安装依赖很慢？
```bash
# 使用淘宝镜像
npm config set registry https://registry.npmmirror.com
```

### Q: 端口被占用？
修改 webpack.config.js 中的 `devServer.port`

### Q: 找不到 webpack 命令？
```bash
# 确保在正确的目录
cd D:\code\std_webpack\XX-chapter-name

# 确保已安装依赖
npm install
```

### Q: 构建报错？
1. 检查 Node.js 版本（建议 v14+）
2. 删除 node_modules 重新安装
3. 检查配置文件语法

## 📊 学习进度追踪

- [ ] 第1章：Getting Started
- [ ] 第2章：Asset Management
- [ ] 第3章：Output Management
- [ ] 第4章：Development
- [ ] 第5章：Production
- [ ] 第6章：Code Splitting
- [ ] 第7章：Caching
- [ ] 第8章：Tree Shaking

## 🔗 相关资源

- **官方文档**：https://webpack.js.org/
- **中文文档**：https://webpack.docschina.org/
- **GitHub**：https://github.com/webpack/webpack
- **配置生成器**：https://createapp.dev/webpack

## 💡 小技巧

### 快速查看所有章节
```bash
cd D:\code\std_webpack
dir /b
```

### 批量安装所有章节依赖
```bash
for /d %d in (0*) do (cd %d && npm install && cd ..)
```

### 清理所有 node_modules
```bash
for /d %d in (0*) do (rd /s /q "%d\node_modules" 2>nul)
```

---

**准备好了吗？开始你的 Webpack 学习之旅吧！** 🚀
