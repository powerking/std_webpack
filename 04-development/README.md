# 第4章：Development - 开发环境

## 学习目标
- 配置 Source Maps 调试代码
- 使用 Watch Mode 自动编译
- 使用 webpack-dev-server 热更新

## 新增概念

### 1. Mode（模式）
```javascript
mode: 'development'  // 或 'production' 或 'none'
```
- `development`：优化开发体验，生成 source map
- `production`：优化性能，代码压缩

### 2. Source Maps（源码映射）
```javascript
devtool: 'inline-source-map'
```

常用选项：
- `eval`：最快，但不提供列信息
- `inline-source-map`：完整映射，适合开发
- `source-map`：生成独立 .map 文件
- `cheap-module-source-map`：快速且只映射行

### 3. Watch Mode（监听模式）
```json
"scripts": {
  "watch": "webpack --watch"
}
```
自动监听文件变化并重新编译。

### 4. webpack-dev-server（开发服务器）
```javascript
devServer: {
  static: './dist',
  port: 8080,
  hot: true,  // 热模块替换（HMR）
}
```

### 5. Runtime Chunk
```javascript
optimization: {
  runtimeChunk: 'single',  // 将运行时代码提取到单独文件
}
```

## 运行步骤

### 方式1：Watch Mode
```bash
cd D:\code\std_webpack\04-development
npm install
npm run watch
```
修改代码会自动编译，但需要手动刷新浏览器。

### 方式2：Dev Server（推荐）
```bash
npm start
```
自动打开浏览器 `http://localhost:8080`，支持热更新！

## 调试技巧

1. **查看源码**：在浏览器开发者工具中可以看到原始的 TypeScript/ES6 代码
2. **设置断点**：直接在源码中设置断点调试
3. **热更新**：修改代码保存后，页面自动更新

## 下一步
学习第5章：Production（生产环境）
