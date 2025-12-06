# 第8章：Tree Shaking - 摇树优化

## 学习目标
- 理解 Tree Shaking 的原理
- 学习如何移除未使用的代码
- 配置 sideEffects
- 优化最终 bundle 体积

## 什么是 Tree Shaking？

Tree Shaking 是一个术语，表示**移除 JavaScript 上下文中的未引用代码（dead-code）**。

形象比喻：摇树使枯叶掉落，只保留有用的枝干。

## 工作原理

### 前提条件

Tree Shaking 依赖于 ES6 的模块语法：
- ✅ `import` 和 `export`（静态结构）
- ❌ `require` 和 `module.exports`（动态加载）

### 示例

```javascript
// math.js
export function square(x) { return x * x; }
export function cube(x) { return x * x * x; }

// index.js
import { cube } from './math.js';  // 只导入 cube
console.log(cube(5));

// 结果：square 函数会被移除
```

## 启用 Tree Shaking

### 1. 使用 production 模式

```javascript
module.exports = {
  mode: 'production',  // 自动启用 Tree Shaking
};
```

### 2. 手动配置（development 模式）

```javascript
module.exports = {
  mode: 'development',
  optimization: {
    usedExports: true,      // 标记未使用的导出
    minimize: true,         // 启用压缩（移除死代码）
    concatenateModules: true, // 作用域提升
  },
};
```

## sideEffects 配置

### 什么是 Side Effects（副作用）？

副作用是指模块被导入时，除了导出值之外还做了其他事情：
- 修改全局变量
- 添加 polyfill
- 修改原型链
- 导入 CSS 文件

### 配置示例

**package.json**：
```json
{
  "sideEffects": false
}
```
表示所有模块都没有副作用，可以安全地 Tree Shaking。

**指定有副作用的文件**：
```json
{
  "sideEffects": [
    "*.css",
    "*.scss",
    "./src/polyfills.js"
  ]
}
```

### Webpack 配置

```javascript
module.exports = {
  module: {
    rules: [
      {
        test: /\.js$/,
        sideEffects: false,  // 标记 JS 文件没有副作用
      },
      {
        test: /\.css$/,
        sideEffects: true,   // CSS 有副作用，不能删除
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
};
```

## 常见陷阱

### 1. 使用了 CommonJS 语法

```javascript
// ❌ 不支持 Tree Shaking
const { cube } = require('./math.js');

// ✅ 支持 Tree Shaking
import { cube } from './math.js';
```

### 2. 导入整个模块

```javascript
// ❌ 不好：导入整个库
import _ from 'lodash';
_.join([1, 2], ',');

// ✅ 好：只导入需要的函数
import join from 'lodash/join';
join([1, 2], ',');

// ✅ 更好：使用支持 Tree Shaking 的版本
import { join } from 'lodash-es';
join([1, 2], ',');
```

### 3. Babel 配置问题

```javascript
// .babelrc
{
  "presets": [
    ["@babel/preset-env", {
      "modules": false  // 不要将 ES6 模块转换为 CommonJS
    }]
  ]
}
```

## 验证 Tree Shaking

### 运行构建

```bash
cd D:\code\std_webpack\08-tree-shaking
npm install
npm run build
```

### 检查输出

打开 `dist/bundle.js`，搜索：
- ✅ 应该找到 `cube` 函数
- ❌ 不应该找到 `square` 和 `unused` 函数

### 使用 webpack-bundle-analyzer

```bash
npm install --save-dev webpack-bundle-analyzer
```

```javascript
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

module.exports = {
  plugins: [
    new BundleAnalyzerPlugin()
  ]
};
```

## 实际应用

### 1. UI 组件库

```javascript
// ❌ 导入整个 antd（体积大）
import { Button } from 'antd';

// ✅ 按需导入（配合 babel-plugin-import）
import Button from 'antd/es/button';
```

### 2. 工具库

```javascript
// ❌ 导入整个 lodash（70KB+）
import _ from 'lodash';

// ✅ 使用 lodash-es（支持 Tree Shaking）
import { debounce } from 'lodash-es';
```

### 3. Date 库

```javascript
// ❌ moment.js（大而全）
import moment from 'moment';

// ✅ day.js（轻量，支持 Tree Shaking）
import dayjs from 'dayjs';
```

## 最佳实践

1. ✅ 使用 ES6 模块语法（`import/export`）
2. ✅ 在 `package.json` 中配置 `sideEffects`
3. ✅ 使用 `mode: 'production'`
4. ✅ 选择支持 Tree Shaking 的第三方库
5. ✅ 避免导入整个库
6. ✅ 使用工具分析 bundle 体积

## 体积对比示例

### 未优化
```
bundle.js: 500 KB
- lodash 完整库: 300 KB
- 业务代码: 200 KB
```

### Tree Shaking 后
```
bundle.js: 220 KB
- lodash 使用的函数: 20 KB
- 业务代码: 200 KB
节省: 280 KB (56%)
```

## 调试技巧

### 查看未使用的导出

development 模式 + usedExports：

```javascript
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "cube": () => (/* binding */ cube)
/* harmony export */   // "square" 被标记为未使用
/* harmony export */ });
```

### 查看最终结果

production 模式会真正移除代码。

## 工具推荐

1. **webpack-bundle-analyzer** - 可视化分析 bundle
2. **source-map-explorer** - 分析源码映射
3. **bundlephobia** - 查看 npm 包的体积

## 总结

Tree Shaking 的关键：
- 📦 **使用 ES6 模块**
- 🔧 **production 模式**
- 📝 **配置 sideEffects**
- 📊 **分析和验证**

掌握 Tree Shaking 可以显著减小 bundle 体积，提升应用性能！
