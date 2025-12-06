# 第19章：Public Path - 公共路径

## 学习目标
- 理解 publicPath 的作用
- 配置不同环境的资源路径
- 运行时动态设置 publicPath
- CDN 部署实践

## 什么是 Public Path？

**publicPath** 指定了浏览器加载资源（JS、CSS、图片等）时使用的基础路径。

### 应用场景
- 📦 部署到 CDN
- 🌐 子目录部署
- 🔄 动态资源路径
- 🎯 多环境配置

---

## 配置方式

### 1. 构建时配置

```javascript
output: {
  publicPath: 'https://cdn.example.com/assets/'
}
```

**效果**：
```html
<script src="https://cdn.example.com/assets/main.abc123.js"></script>
```

### 2. 命令行配置

```bash
webpack --env cdn=https://cdn.example.com/
```

### 3. 运行时配置

```javascript
// 在入口文件最顶部
__webpack_public_path__ = 'https://cdn.example.com/';
```

---

## 常用配置示例

### 根路径（默认）
```javascript
publicPath: '/'
```
→ `/main.js`, `/style.css`

### 相对路径
```javascript
publicPath: './'
```
→ `./main.js`, `./style.css`

### 绝对路径
```javascript
publicPath: '/assets/'
```
→ `/assets/main.js`, `/assets/style.css`

### CDN 路径
```javascript
publicPath: 'https://cdn.example.com/'
```
→ `https://cdn.example.com/main.js`

### 自动（推荐）
```javascript
publicPath: 'auto'  // Webpack 5
```
自动推断，适合大多数场景。

---

## 运行时动态设置

```javascript
// src/index.js (最顶部)
if (process.env.NODE_ENV === 'production') {
  __webpack_public_path__ = 'https://cdn.example.com/';
} else {
  __webpack_public_path__ = '/';
}

// 其他代码...
import('./module');  // 使用动态 publicPath
```

---

## CDN 部署实践

### 步骤 1：构建

```bash
webpack --env cdn=https://cdn.example.com/v1.0.0/
```

### 步骤 2：上传到 CDN

```bash
# 上传 dist/ 到 CDN
aws s3 sync ./dist s3://my-bucket/v1.0.0/
```

### 步骤 3：HTML 引用

```html
<!-- CDN 上的资源 -->
<script src="https://cdn.example.com/v1.0.0/main.abc123.js"></script>
```

---

## 子目录部署

部署到 `example.com/app/`：

```javascript
output: {
  publicPath: '/app/'
}
```

访问：`https://example.com/app/index.html`

资源路径：
- `/app/main.js`
- `/app/images/logo.png`

---

## 动态导入与 publicPath

```javascript
// 动态导入会使用 publicPath
const module = await import('./module.js');

// 实际请求：
// https://cdn.example.com/module.abc123.js
```

---

## 运行示例

```bash
cd D:\code\std_webpack\19-public-path
npm install

# 默认构建
npm run build

# CDN 构建
npm run build:cdn
```

查看 `dist/index.html`，检查资源路径。

---

## 最佳实践

### 1. 使用环境变量

```javascript
const publicPath = process.env.PUBLIC_PATH || '/';

output: {
  publicPath
}
```

### 2. 版本号管理

```javascript
const version = require('./package.json').version;

publicPath: `https://cdn.example.com/v${version}/`
```

### 3. 多 CDN 支持

```javascript
const cdns = [
  'https://cdn1.example.com',
  'https://cdn2.example.com',
];

const cdn = cdns[Math.floor(Math.random() * cdns.length)];
__webpack_public_path__ = `${cdn}/assets/`;
```

---

## 常见问题

### Q: publicPath 什么时候需要？
A:
- 部署到 CDN
- 部署到子目录
- 多环境部署

### Q: 为什么资源404？
A: 检查 publicPath 是否正确，是否与实际部署路径匹配。

### Q: 开发环境需要设置吗？
A: 通常不需要，dev-server 会自动处理。

---

## 总结

- 🎯 publicPath 控制资源加载路径
- 📦 支持 CDN、子目录部署
- 🔧 可以运行时动态设置
- ⚙️ 使用 'auto' 自动推断（推荐）
