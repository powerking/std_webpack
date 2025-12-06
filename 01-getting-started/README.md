# 第1章：Getting Started - 入门指南

## 学习目标
- 了解 Webpack 的基本概念
- 学习如何安装和配置 Webpack
- 创建第一个 Webpack 项目

## 项目结构
```
01-getting-started/
├── dist/
│   └── index.html          # HTML 文件
├── src/
│   └── index.js            # 入口 JS 文件
├── package.json            # 项目配置
└── webpack.config.js       # Webpack 配置
```

## 核心概念

### 1. Entry（入口）
```javascript
entry: './src/index.js'
```
入口起点指示 Webpack 应该使用哪个模块作为构建依赖图的开始。

### 2. Output（输出）
```javascript
output: {
  filename: 'main.js',
  path: path.resolve(__dirname, 'dist')
}
```
告诉 Webpack 在哪里输出它所创建的 bundle，以及如何命名。

## 运行步骤

### 1. 安装依赖
```bash
cd D:\code\std_webpack\01-getting-started
npm install
```

### 2. 构建项目
```bash
npm run build
```

### 3. 查看结果
在浏览器中打开 `dist/index.html`，你会看到 "Hello webpack"。

## 工作原理

1. Webpack 从 `src/index.js` 开始
2. 发现 `import _ from 'lodash'`
3. 将 lodash 和你的代码打包到 `dist/main.js`
4. HTML 加载 `main.js` 运行

## 关键知识点

### npm scripts
```json
"scripts": {
  "build": "webpack"
}
```
运行 `npm run build` 等同于运行 `webpack` 命令。

### 模块导入
```javascript
import _ from 'lodash';  // ES6 模块语法
```
Webpack 支持 ES6、CommonJS、AMD 等多种模块语法。

## 下一步
学习第2章：Asset Management（资源管理）
