# 第11章：Environment Variables - 环境变量

## 学习目标
- 理解环境变量的作用
- 使用 DefinePlugin 定义变量
- 使用 dotenv-webpack 加载 .env 文件
- 区分开发和生产环境配置

## 为什么需要环境变量？

### 问题场景
```javascript
// ❌ 硬编码配置
const API_URL = 'https://api.example.com';

// 问题：
// 1. 开发和生产使用不同 API
// 2. 敏感信息暴露在代码中
// 3. 无法灵活配置
```

### 解决方案
```javascript
// ✅ 使用环境变量
const API_URL = process.env.API_URL;

// 优势：
// 1. 开发/生产分离
// 2. 敏感信息隐藏
// 3. 灵活配置
```

## DefinePlugin

### 基础用法

```javascript
const webpack = require('webpack');

module.exports = {
  plugins: [
    new webpack.DefinePlugin({
      'process.env.NODE_ENV': JSON.stringify('production'),
      'process.env.API_URL': JSON.stringify('https://api.com'),
      VERSION: JSON.stringify('1.0.0'),
      DEBUG: true,
    }),
  ],
};
```

### 注意事项

#### 1. 必须使用 JSON.stringify
```javascript
// ❌ 错误
'process.env.NODE_ENV': 'production'  // 结果：production（变量��）

// ✅ 正确
'process.env.NODE_ENV': JSON.stringify('production')  // 结果："production"（字符串）
```

#### 2. 代码中的使用
```javascript
// DefinePlugin 会进行文本替换
if (process.env.NODE_ENV === 'production') {
  // 构建后变成：
  // if ("production" === 'production') {
}
```

## 命令行传递环境变量

### package.json 配置

```json
{
  "scripts": {
    "build:dev": "webpack --env goal=development",
    "build:prod": "webpack --env goal=production",
    "build:staging": "webpack --env goal=staging --env api=staging"
  }
}
```

### webpack.config.js 接收

```javascript
module.exports = (env) => {
  console.log('env:', env);
  // env: { goal: 'development' }

  return {
    mode: env.goal || 'development',
    plugins: [
      new webpack.DefinePlugin({
        'process.env.NODE_ENV': JSON.stringify(env.goal),
      }),
    ],
  };
};
```

## dotenv-webpack

### 安装
```bash
npm install --save-dev dotenv-webpack
```

### 基础配置

```javascript
const Dotenv = require('dotenv-webpack');

module.exports = {
  plugins: [
    new Dotenv({
      path: './.env',           // .env 文件路径
      safe: true,               // 加载 .env.example
      systemvars: true,         // 加载系统环境变量
      silent: false,            // 隐藏错误
      defaults: false,          // 加载 .env.defaults
    }),
  ],
};
```

### .env 文件

```.env
# API 配置
API_URL=https://api.development.com
API_KEY=dev-api-key-12345

# 数据库配置
DB_HOST=localhost
DB_PORT=5432
DB_NAME=myapp_dev

# 功能开关
ENABLE_ANALYTICS=false
ENABLE_DEBUG=true
```

### 多环境配置

```javascript
module.exports = (env) => {
  return {
    plugins: [
      new Dotenv({
        path: `./.env.${env.goal || 'development'}`,
      }),
    ],
  };
};
```

文件结构：
```
.env.development      # 开发环境
.env.production       # 生产环境
.env.staging          # 预发布环境
.env.example          # 示例文件（提交到 Git）
```

## 安全最佳实践

### 1. 不要提交敏感信息

```.gitignore
.env
.env.local
.env.*.local
```

### 2. 使用 .env.example

```.env.example
# API 配置（示例）
API_URL=
API_KEY=

# 数据库配置（示例）
DB_HOST=
DB_PORT=
DB_NAME=
```

### 3. 区分公开和敏感变量

```javascript
// 公开变量（可以暴露在前端）
process.env.API_URL        // ✅
process.env.VERSION        // ✅

// 敏感变量（不应该暴露）
process.env.SECRET_KEY     // ❌
process.env.DB_PASSWORD    // ❌
```

## 实际应用场景

### 1. API 地址切换

```javascript
const API_BASE = process.env.API_URL;

// 开发：https://dev-api.com
// 生产：https://api.com
```

### 2. 功能开关（Feature Flags）

```javascript
if (process.env.ENABLE_NEW_FEATURE === 'true') {
  // 启用新功能
}
```

### 3. 调试模式

```javascript
if (process.env.DEBUG === 'true') {
  console.log('Debug info:', data);
}
```

### 4. 不同环境的配置

```javascript
const config = {
  apiUrl: process.env.API_URL,
  timeout: process.env.API_TIMEOUT || 5000,
  retries: process.env.API_RETRIES || 3,
};
```

## 运行示例

```bash
cd D:\code\std_webpack\11-environment-variables
npm install

# 开发环境构建
npm run build:dev

# 生产环境构建
npm run build:prod
```

查看 `dist/bundle.js`，环境变量会被替换为实际值。

## 与其他工具集成

### 1. React
```javascript
// Create React App 自动支持
// .env 中的变量必须以 REACT_APP_ 开头
REACT_APP_API_URL=https://api.com

// 使用
console.log(process.env.REACT_APP_API_URL);
```

### 2. Vue CLI
```javascript
// .env 中的变量必须以 VUE_APP_ 开头
VUE_APP_API_URL=https://api.com

// 使用
console.log(process.env.VUE_APP_API_URL);
```

### 3. Node.js
```javascript
// 直接使用 dotenv 包
require('dotenv').config();
console.log(process.env.API_URL);
```

## 调试技巧

### 1. 查看所有环境变量

```javascript
console.log('All env:', process.env);
```

### 2. 验证必需的变量

```javascript
const requiredEnvVars = ['API_URL', 'API_KEY'];

requiredEnvVars.forEach((key) => {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
});
```

### 3. 提供默认值

```javascript
const API_URL = process.env.API_URL || 'http://localhost:3000';
const TIMEOUT = parseInt(process.env.TIMEOUT) || 5000;
```

## 常见问题

### Q: process.env 在浏览器中不存在？
A: DefinePlugin 会在构建时进行文本替换，不是真的 process.env。

### Q: 如何传递复杂对象？
```javascript
// 使用 JSON
const config = JSON.parse(process.env.CONFIG);

// DefinePlugin 中
'process.env.CONFIG': JSON.stringify(JSON.stringify({ a: 1, b: 2 }))
```

### Q: 环境变量不生效？
1. 检查是否 JSON.stringify
2. 重新构建项目
3. 检查 .env 文件路径

## 总结

环境变量的关键点：
- 🔧 使用 DefinePlugin 或 dotenv-webpack
- 🔒 不要提交敏感信息到 Git
- 🎯 区分开发/生产/测试环境
- ✅ 提供 .env.example 作为模板
- 📝 验证必需的环境变量
