# 第10章：Authoring Libraries - 创建库

## 学习目标
- 学习如何使用 Webpack 创建 JavaScript 库
- 理解 UMD 模块格式
- 配置 externals 避免打包依赖
- 发布库到 npm

## 库 vs 应用

| 特性 | 应用（Application） | 库（Library） |
|------|-------------------|--------------|
| 目标 | 最终用户 | 开发者 |
| 输出 | HTML + Bundle | JS 文件 |
| 依赖 | 打包所有依赖 | externals（不打包） |
| 格式 | 单一格式 | 多种格式（UMD/ESM/CJS） |

## Library Output 配置

### 1. 基础配置
```javascript
output: {
  filename: 'my-library.js',
  library: {
    name: 'MyLibrary',  // 全局变量名
    type: 'umd',        // 模块类型
  },
}
```

### 2. Library Type 选项

| Type | 说明 | 使用场景 |
|------|------|---------|
| `var` | 变量赋值 | 简单库 |
| `umd` | UMD（推荐） | 通用库 |
| `commonjs` | CommonJS | Node.js |
| `commonjs2` | CommonJS2 | Node.js |
| `amd` | AMD | RequireJS |
| `module` | ES Module | 现代浏览器 |
| `this` | 赋值给 this | - |
| `window` | 赋值给 window | 浏览器 |
| `global` | 赋值给 global | Node.js |

### 3. UMD（Universal Module Definition）

UMD 同时支持：
- AMD（RequireJS）
- CommonJS（Node.js）
- 全局变量（浏览器 script 标签）

```javascript
library: {
  name: 'MyLibrary',
  type: 'umd',
  export: 'default',  // 导出默认值
}
```

## Externals 配置

### 为什么需要 externals？

```javascript
// ❌ 不好：将 lodash 打包进库
import _ from 'lodash';
// 结果：库体积 + 70KB

// ✅ 好：将 lodash 声明为外部依赖
externals: {
  lodash: 'lodash'
}
// 结果：用户自己安装 lodash
```

### 配置示例

```javascript
externals: {
  lodash: {
    commonjs: 'lodash',   // require('lodash')
    commonjs2: 'lodash',  // module.exports
    amd: 'lodash',        // define(['lodash'])
    root: '_',            // window._
  },
}
```

### 简写形式

```javascript
// 所有环境使用相同名称
externals: {
  lodash: 'lodash',
  react: 'react',
}
```

## Package.json 配置

### 库的 package.json

```json
{
  "name": "my-webpack-library",
  "version": "1.0.0",
  "main": "dist/my-library.js",           // CommonJS 入口
  "module": "dist/my-library.esm.js",     // ES Module 入口
  "browser": "dist/my-library.umd.js",    // 浏览器入口
  "types": "dist/index.d.ts",             // TypeScript 类型
  "files": [
    "dist"
  ],
  "peerDependencies": {
    "lodash": "^4.17.0"
  }
}
```

### 字段说明

| 字段 | 说明 |
|------|------|
| `main` | Node.js 默认入口（CommonJS） |
| `module` | ES Module 入口（Tree Shaking） |
| `browser` | 浏览器入口 |
| `types` | TypeScript 类型定义 |
| `files` | 发布到 npm 的文件 |
| `peerDependencies` | 对等依赖 |

## 多格式输出

### Webpack 配置数组

```javascript
module.exports = [
  // UMD 格式
  {
    entry: './src/index.js',
    output: {
      filename: 'my-library.js',
      library: {
        name: 'MyLibrary',
        type: 'umd',
      },
    },
  },
  // ES Module 格式
  {
    entry: './src/index.js',
    output: {
      filename: 'my-library.esm.js',
      library: {
        type: 'module',
      },
    },
    experiments: {
      outputModule: true,
    },
  },
];
```

## 使用示例

### 1. CommonJS（Node.js）
```javascript
const MyLibrary = require('my-webpack-library');
console.log(MyLibrary(3)); // 'Three'
```

### 2. ES Module
```javascript
import MyLibrary from 'my-webpack-library';
console.log(MyLibrary(3)); // 'Three'
```

### 3. Script 标签
```html
<script src="https://unpkg.com/lodash"></script>
<script src="my-library.js"></script>
<script>
  console.log(MyLibrary(3)); // 'Three'
</script>
```

### 4. AMD（RequireJS）
```javascript
require(['my-library'], function(MyLibrary) {
  console.log(MyLibrary(3)); // 'Three'
});
```

## 发布到 npm

### 1. 构建库
```bash
npm run build
```

### 2. 测试本地
```bash
npm link
cd ../test-project
npm link my-webpack-library
```

### 3. 发布
```bash
npm login
npm publish
```

### 4. 版本管理
```bash
npm version patch  # 1.0.0 -> 1.0.1
npm version minor  # 1.0.0 -> 1.1.0
npm version major  # 1.0.0 -> 2.0.0
```

## 最佳实践

### 1. 提供多种格式
```javascript
// UMD - 兼容性最好
// ESM - 支持 Tree Shaking
// CJS - Node.js 标准
```

### 2. 正确使用 externals
```javascript
// ❌ 打包 React
dependencies: { "react": "^18.0.0" }

// ✅ 声明为 peer dependency
peerDependencies: { "react": "^18.0.0" }
```

### 3. 提供 TypeScript 类型
```typescript
// index.d.ts
declare module 'my-library' {
  export default function numToWord(num: number): string;
  export function wordToNum(word: string): number;
}
```

### 4. 版本语义化
- `1.0.0` - 主版本.次版本.补丁版本
- 补丁：Bug 修复
- 次版本：新功能（向后兼容）
- 主版本：破坏性更改

## 完整示例

### 运行构建
```bash
cd D:\code\std_webpack\10-authoring-libraries
npm install
npm run build
```

### 测试库
```javascript
// test.js
const MyLibrary = require('./dist/my-library.js');
console.log(MyLibrary(3)); // 'Three'
```

## 常见库的配置

### React 组件库
```javascript
externals: {
  react: 'react',
  'react-dom': 'react-dom',
}
```

### Vue 组件库
```javascript
externals: {
  vue: 'vue',
}
```

### 工具库
```javascript
externals: {
  lodash: '_',
  moment: 'moment',
}
```

## 工具推荐

1. **np** - 更好的 npm publish
2. **semantic-release** - 自动化版本管理
3. **bundlephobia** - 查看库的体积
4. **npm-check** - 检查依赖更新

## 总结

创建库的关键点：
- 📦 使用 UMD 格式支持多种环境
- 🔗 使用 externals 避免打包依赖
- 📝 配置正确的 package.json
- 🎯 提供 TypeScript 类型定义
- 🚀 语义化版本管理
