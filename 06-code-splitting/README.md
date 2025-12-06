# 第6章：Code Splitting - 代码分割

## 学习目标
- 理解代码分割的重要性
- 掌握三种代码分割方式
- 学习懒加载技术
- 优化首屏加载速度

## 代码分割的三种方式

### 1. Entry Points（入口点分割）
在配置文件中定义多个入口：

```javascript
entry: {
  index: './src/index.js',
  another: './src/another-module.js',
}
```

**优点**：简单直接
**缺点**：如果入口之间有重复模块，会被重复打包

### 2. SplitChunksPlugin（防止重复）
自动提取公共依赖：

```javascript
optimization: {
  splitChunks: {
    chunks: 'all',  // 对所有 chunk 进行分割
  },
}
```

**效果**：
- lodash 被单独提取到 `vendors~index~another.bundle.js`
- 避免重复打包

### 3. Dynamic Imports（动态导入）
使用 `import()` 语法按需加载：

```javascript
// 返回 Promise
function getComponent() {
  return import('lodash').then(({ default: _ }) => {
    // 使用 lodash
  });
}

// 使用 async/await
async function getComponentAsync() {
  const { default: _ } = await import('lodash');
  // 使用 lodash
}
```

**Magic Comments（魔法注释）**：
```javascript
import(
  /* webpackChunkName: "my-chunk-name" */
  /* webpackMode: "lazy" */
  /* webpackPreload: true */
  './module'
);
```

## 懒加载示例

```javascript
button.onclick = async () => {
  // 点击时才加载模块
  const module = await import('./heavy-module.js');
  module.run();
};
```

## 运行步骤

```bash
cd D:\code\std_webpack\06-code-splitting
npm install
npm run build
```

查看 `dist/` 目录，会看到多个 bundle：
- `index.bundle.js` - 主入口
- `another.bundle.js` - 另一个入口
- `vendors-node_modules_lodash_lodash_js.bundle.js` - 公共依赖

## 开发服务器测试

```bash
npm start
```

打开浏览器控制台的 Network 标签：
1. 首次加载只下载必要的 bundle
2. 点击按钮后，动态加载 lodash chunk
3. 观察网络请求的时机

## SplitChunks 常用配置

```javascript
optimization: {
  splitChunks: {
    chunks: 'all',           // 分割所有类型的 chunk
    minSize: 20000,          // 最小尺寸（字节）
    minChunks: 1,            // 最小引用次数
    maxAsyncRequests: 30,    // 最大异步请求数
    maxInitialRequests: 30,  // 最大初始请求数
    cacheGroups: {
      defaultVendors: {
        test: /[\\/]node_modules[\\/]/,
        priority: -10,
        reuseExistingChunk: true,
      },
      default: {
        minChunks: 2,
        priority: -20,
        reuseExistingChunk: true,
      },
    },
  },
}
```

## 最佳实践

1. **第三方库**：提取到单独的 vendor bundle
2. **公共代码**：提取到 common bundle
3. **按路由分割**：每个路由对应一个 chunk
4. **懒加载**：非首屏内容延迟加载

## 实际应用场景

- **单页应用（SPA）**：按路由分割代码
- **大型组件**：点击时才加载（如富文本编辑器）
- **图表库**：需要时才加载
- **第三方插件**：按需加载

## 下一步
学习第7章：Caching（缓存）
