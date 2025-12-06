# 第13章：TypeScript - TypeScript 集成

## 学习目标
- 配置 Webpack 支持 TypeScript
- 理解 ts-loader 的工作原理
- 配置 tsconfig.json
- TypeScript + Webpack 最佳实践

## 为什么使用 TypeScript？

### 优势
- ✅ 类型安全，减少运行时错误
- ✅ 更好的 IDE 支持（自动补全、重构）
- ✅ 面向对象编程（类、接口、泛型）
- ✅ 编译时发现错误
- ✅ 更好的代码可维护性

## 安装依赖

```bash
npm install --save-dev typescript ts-loader
```

## 配置 Webpack

```javascript
module.exports = {
  entry: './src/index.ts',  // 入口改为 .ts
  module: {
    rules: [
      {
        test: /\.tsx?$/,      // 匹配 .ts 和 .tsx
        use: 'ts-loader',     // 使用 ts-loader
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js'],  // 自动解析扩展名
  },
};
```

## tsconfig.json 配置

### 基础配置

```json
{
  "compilerOptions": {
    "outDir": "./dist/",          // 输出目录
    "sourceMap": true,            // 生成 source map
    "noImplicitAny": true,        // 不允许隐式 any
    "module": "es6",              // 模块系统
    "target": "es5",              // 编译目标
    "jsx": "react",               // JSX 支持
    "allowJs": true,              // 允许 JS 文件
    "moduleResolution": "node"    // 模块解析策略
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
```

### 严格模式

```json
{
  "compilerOptions": {
    "strict": true,                        // 启用所有严格检查
    "noImplicitAny": true,                 // 不允许隐式 any
    "strictNullChecks": true,              // 严格空值检查
    "strictFunctionTypes": true,           // 严格函数类型
    "strictBindCallApply": true,           // 严格 bind/call/apply
    "strictPropertyInitialization": true,  // 严格属性初始化
    "noImplicitThis": true,                // 不允许隐式 this
    "alwaysStrict": true                   // 始终严格模式
  }
}
```

### 重要选项说明

| 选项 | 说明 |
|------|------|
| `target` | 编译目标（es5, es6, es2020 等） |
| `module` | 模块系统（commonjs, es6, esnext） |
| `lib` | 包含的库文件（dom, es2015 等） |
| `jsx` | JSX 编译方式（react, preserve） |
| `declaration` | 生成 .d.ts 声明文件 |
| `sourceMap` | 生成 source map |
| `outDir` | 输出目录 |
| `rootDir` | 源码根目录 |

## TypeScript 特性示例

### 1. 接口和类型

```typescript
interface User {
  name: string;
  age: number;
  email?: string;  // 可选属性
}

type ID = string | number;

type UserWithID = User & { id: ID };  // 交叉类型
```

### 2. 泛型

```typescript
function identity<T>(arg: T): T {
  return arg;
}

class GenericNumber<T> {
  zeroValue: T;
  add: (x: T, y: T) => T;
}
```

### 3. 枚举

```typescript
enum Direction {
  Up = 1,
  Down,
  Left,
  Right,
}

console.log(Direction.Up);  // 1
```

### 4. 类

```typescript
class Animal {
  constructor(public name: string) {}

  move(distance: number = 0) {
    console.log(`${this.name} moved ${distance}m.`);
  }
}

class Dog extends Animal {
  bark() {
    console.log('Woof! Woof!');
  }
}
```

## Source Maps

### 配置

```javascript
// webpack.config.js
module.exports = {
  devtool: 'inline-source-map',  // 开发环境
};
```

```json
// tsconfig.json
{
  "compilerOptions": {
    "sourceMap": true
  }
}
```

### 效果
- 浏览器调试时看到原始 TypeScript 代码
- 设置断点在 .ts 文件中
- 错误堆栈指向 TypeScript 源码

## 导入第三方库

### 1. 带类型定义的库

```bash
npm install lodash
npm install --save-dev @types/lodash
```

```typescript
import _ from 'lodash';
_.chunk([1, 2, 3, 4], 2);  // 类型安全
```

### 2. 没有类型定义的库

```typescript
// 声明模块
declare module 'legacy-lib' {
  export function doSomething(): void;
}

// 使用
import { doSomething } from 'legacy-lib';
```

### 3. 全局类型

```typescript
// global.d.ts
interface Window {
  myCustomAPI: {
    doSomething(): void;
  };
}

// 使用
window.myCustomAPI.doSomething();
```

## 与 Babel 配合使用

### 安装

```bash
npm install --save-dev @babel/core @babel/preset-env @babel/preset-typescript babel-loader
```

### 配置

```javascript
module: {
  rules: [
    {
      test: /\.tsx?$/,
      use: [
        'babel-loader',
        'ts-loader',
      ],
      exclude: /node_modules/,
    },
  ],
}
```

### babel.config.js

```javascript
module.exports = {
  presets: [
    '@babel/preset-env',
    '@babel/preset-typescript',
  ],
};
```

### TypeScript vs Babel

| 特性 | TypeScript | Babel |
|------|-----------|-------|
| 类型检查 | ✅ | ❌ |
| 编译速度 | 慢 | 快 |
| 插件生态 | 小 | 大 |
| 推荐方案 | 类型检查 | 代码转换 |

## 运行示例

```bash
cd D:\code\std_webpack\13-typescript
npm install
npm start
```

浏览器会自动打开，查看 TypeScript 编译后的效果。

## 常见问题

### Q: 找不到模块？
```typescript
// 添加声明
declare module '*.png';
declare module '*.svg';
declare module '*.jpg';
```

### Q: 类型检查太严格？
```json
{
  "compilerOptions": {
    "strict": false,           // 关闭严格模式
    "noImplicitAny": false     // 允许隐式 any
  }
}
```

### Q: 如何忽略类型错误？
```typescript
// @ts-ignore
const value = someLegacyCode();

// 或使用 any
const value: any = someLegacyCode();
```

### Q: 编译很慢？
```javascript
// 使用 fork-ts-checker-webpack-plugin
const ForkTsCheckerWebpackPlugin = require('fork-ts-checker-webpack-plugin');

module.exports = {
  plugins: [
    new ForkTsCheckerWebpackPlugin(),
  ],
};
```

## 最佳实践

### 1. 启用严格模式
```json
{
  "compilerOptions": {
    "strict": true
  }
}
```

### 2. 提供类型声明
```typescript
// types.ts
export interface User {
  id: number;
  name: string;
}
```

### 3. 使用 Lint
```bash
npm install --save-dev @typescript-eslint/parser @typescript-eslint/eslint-plugin
```

### 4. 路径别名
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

```typescript
import { User } from '@/types/user';
```

## TypeScript + React

```bash
npm install --save react react-dom
npm install --save-dev @types/react @types/react-dom
```

```typescript
import React from 'react';

interface Props {
  name: string;
}

const Greeting: React.FC<Props> = ({ name }) => {
  return <h1>Hello, {name}!</h1>;
};
```

## 总结

TypeScript + Webpack 关键点：
- 📦 使用 ts-loader 编译 TypeScript
- ⚙️ 配置 tsconfig.json
- 🔍 启用 Source Maps 调试
- 📚 安装 @types 类型定义
- 🎯 启用严格模式提高代码质量
