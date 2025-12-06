# 第12章：Shimming - 垫片

## 学习目标
- 理解 Shimming 的概念
- 使用 ProvidePlugin 自动加载模块
- 处理老旧代码和全局变量
- 兼容不支持模块化的代码

## 什么是 Shimming？

**Shimming（垫片）** 是一种技术，用于兼容老旧代码或第三方库，使其能在模块化环境中工作。

### 应用场景
- 老旧代码依赖全局变量（如 `$`, `_`）
- 第三方库没有使用模块化
- 代码中使用 `this` 指向 window
- 需要 polyfill 支持新特性

## ProvidePlugin

### 基础用法

```javascript
const webpack = require('webpack');

module.exports = {
  plugins: [
    new webpack.ProvidePlugin({
      $: 'jquery',           // 自动 import $ from 'jquery'
      _: 'lodash',           // 自动 import _ from 'lodash'
      jQuery: 'jquery',      // 自动 import jQuery from 'jquery'
    }),
  ],
};
```

### 效果

```javascript
// 代码中
$('#app').html('Hello');

// Webpack 自动转换为
import $ from 'jquery';
$('#app').html('Hello');
```

### 导入特定导出

```javascript
new webpack.ProvidePlugin({
  join: ['lodash', 'join'],  // import { join } from 'lodash'
  map: ['lodash', 'map'],
})
```

```javascript
// 代码中
const result = join(['a', 'b'], '-');

// 转换为
import { join } from 'lodash';
const result = join(['a', 'b'], '-');
```

## Shimming this

### 问题

```javascript
// 老旧代码
function getData() {
  this.data = [1, 2, 3];  // this 期望是 window
}
```

在 Webpack 模块中，`this` 是 `undefined`，不是 `window`。

### 解决方案：imports-loader

```bash
npm install --save-dev imports-loader
```

```javascript
module: {
  rules: [
    {
      test: require.resolve('./src/index.js'),
      use: 'imports-loader?wrapper=window',
    },
  ],
}
```

## Shimming 全局变量

### exports-loader

将全局变量转换为模块导出：

```bash
npm install --save-dev exports-loader
```

```javascript
module: {
  rules: [
    {
      test: require.resolve('./src/globals.js'),
      use: 'exports-loader?type=commonjs&exports=file,multiple|helpers.parse|parse',
    },
  ],
}
```

```javascript
// globals.js（老旧代码）
var file = 'test.js';
var helpers = { parse: function() {} };

// 转换后可以
import { file, parse } from './globals.js';
```

## 常见 Shimming 场景

### 1. jQuery 插件

```javascript
// jQuery 插件依赖全局 $
new webpack.ProvidePlugin({
  $: 'jquery',
  jQuery: 'jquery',
})
```

```javascript
// jQuery 插件
(function($) {
  $.fn.myPlugin = function() {
    // plugin code
  };
})(jQuery);  // 自动提供
```

### 2. Lodash

```javascript
new webpack.ProvidePlugin({
  _: 'lodash',
})
```

```javascript
// 代码中直接使用
_.map([1, 2, 3], x => x * 2);
```

### 3. Polyfills

```javascript
entry: {
  app: ['core-js/stable', 'regenerator-runtime/runtime', './src/index.js'],
}
```

### 4. 老旧库

```javascript
// 某些老库期望全局变量
new webpack.ProvidePlugin({
  process: 'process/browser',
  Buffer: ['buffer', 'Buffer'],
})
```

## 运行示例

```bash
cd D:\code\std_webpack\12-shimming
npm install
npm run build
```

打开 `dist/bundle.js`，查看 ProvidePlugin 的效果。

## Shimming vs Modern Imports

### 老旧方式（需要 Shimming）
```javascript
// 依赖全局变量
$('#app').html('Hello');
_.map([1, 2], x => x * 2);
```

### 现代方式（推荐）
```javascript
// 显式导入
import $ from 'jquery';
import { map } from 'lodash';

$('#app').html('Hello');
map([1, 2], x => x * 2);
```

## 最佳实践

### 1. 优先使用显式导入
```javascript
// ✅ 好
import _ from 'lodash';

// ❌ 不好（除非必须）
// 依赖 ProvidePlugin
```

### 2. 限制 Shimming 范围
```javascript
module: {
  rules: [
    {
      test: /legacy-code\.js$/,  // 只对特定文件
      use: 'imports-loader?wrapper=window',
    },
  ],
}
```

### 3. 文档化 Shimming
```javascript
// shimming-config.js
/**
 * Shimming 配置
 *
 * $, jQuery - 用于 jQuery 插件
 * _ - 用于老旧代码
 */
module.exports = {
  $: 'jquery',
  jQuery: 'jquery',
  _: 'lodash',
};
```

### 4. 迁移计划
```javascript
// TODO: 移除 ProvidePlugin，改为显式导入
// 影响文件：legacy.js, old-plugin.js
```

## 相关 Loader

| Loader | 用途 |
|--------|------|
| imports-loader | 注入变量/模块 |
| exports-loader | 导出全局变量 |
| expose-loader | 暴露到全局 |
| script-loader | 在全局上下文执行 |

## 实际案例

### 案例1：迁移 jQuery 项目

```javascript
// 1. 安装 jQuery
npm install jquery

// 2. 配置 ProvidePlugin
new webpack.ProvidePlugin({
  $: 'jquery',
  jQuery: 'jquery',
})

// 3. 代码无需改动
$('#app').fadeIn();  // 直接使用
```

### 案例2：使用老旧图表库

```javascript
// 老库依赖全局变量
window.Chart = Chart;

// Webpack 配置
new webpack.ProvidePlugin({
  Chart: 'legacy-chart-lib',
})
```

### 案例3：Polyfill

```javascript
// babel.config.js
module.exports = {
  presets: [
    ['@babel/preset-env', {
      useBuiltIns: 'usage',    // 按需引入 polyfill
      corejs: 3,
    }]
  ]
};
```

## 调试技巧

### 1. 验证 ProvidePlugin

```javascript
console.log('$ is available:', typeof $ !== 'undefined');
console.log('_ is available:', typeof _ !== 'undefined');
```

### 2. 查看生成的代码

打开 `dist/bundle.js`，搜索 `__webpack_require__`，查看模块如何被加载。

### 3. 避免冲突

```javascript
// 如果已经 import，ProvidePlugin 不会重复注入
import $ from 'jquery';  // 明确导入
// $ 来自 import，不是 ProvidePlugin
```

## 常见问题

### Q: ProvidePlugin vs externals？
A:
- **ProvidePlugin**: 自动 import，代码打包进 bundle
- **externals**: 不打包，从外部获取

### Q: 为什么不推荐过度使用 Shimming？
A:
- 隐式依赖，代码不清晰
- Tree Shaking 失效
- 维护困难
- 推荐逐步迁移到显式导入

### Q: 如何迁移老项目？
A:
1. 使用 ProvidePlugin 快速兼容
2. 逐步将代码改为显式 import
3. 移除 ProvidePlugin

## 总结

Shimming 的关键点：
- 🔧 ProvidePlugin 自动提供模块
- 🛠️ 处理老旧代码和全局变量
- ⚠️ 仅用于兼容，不推荐新代码使用
- 📝 优先使用显式 import
- 🎯 限制 Shimming 范围
