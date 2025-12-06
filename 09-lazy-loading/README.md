# 第9章：Lazy Loading - 懒加载

## 学习目标
- 理解懒加载的概念和优势
- 使用 import() 实现按需加载
- 学习 webpackPrefetch 和 webpackPreload
- 优化页面加载性能

## 什么是懒加载？

懒加载（Lazy Loading）是一种优化技术，将代码在运行时动态加载，而不是在初始加载时全部加载。

### 优势
- ✅ 减小初始 bundle 体积
- ✅ 加快首屏加载速度
- ✅ 按需加载，提升性能
- ✅ 更好的用户体验

## 动态导入语法

### ES6 动态导入
```javascript
// 返回 Promise
import('./module.js')
  .then((module) => {
    module.default();
  })
  .catch((err) => {
    console.error('Error loading module', err);
  });

// 使用 async/await
async function loadModule() {
  const module = await import('./module.js');
  module.default();
}
```

### Magic Comments（魔法注释）

```javascript
import(
  /* webpackChunkName: "my-chunk-name" */  // 指定 chunk 名称
  /* webpackMode: "lazy" */                 // 加载模式
  /* webpackPrefetch: true */               // 预取
  /* webpackPreload: true */                // 预加载
  './module.js'
);
```

## Prefetch vs Preload

### webpackPrefetch（预取）
```javascript
import(/* webpackPrefetch: true */ './module.js');
```

**特点**：
- 浏览器空闲时下载
- 用于未来可能需要的资源
- 不阻塞当前页面
- 添加 `<link rel="prefetch">` 标签

**适用场景**：
- 下一个路由的组件
- 用户可能点击的功能
- 低优先级资源

### webpackPreload（预加载）
```javascript
import(/* webpackPreload: true */ './module.js');
```

**特点**：
- 与父 chunk 并行下载
- 用于当前页面必需的资源
- 中等优先级
- 添加 `<link rel="preload">` 标签

**适用场景**：
- 当前路由的重要资源
- 即将使用的模块
- 关键路径资源

### 对比表

| 特性 | Prefetch | Preload |
|------|----------|---------|
| 加载时机 | 浏览器空闲时 | 立即加载 |
| 优先级 | 低 | 中 |
| 用途 | 未来可能需要 | 当前需要 |
| 缓存 | 是 | 是 |

## 实际应用场景

### 1. 路由懒加载（React Router）
```javascript
import { lazy, Suspense } from 'react';

const Home = lazy(() => import('./routes/Home'));
const About = lazy(() => import('./routes/About'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Suspense>
  );
}
```

### 2. 模态框/对话框
```javascript
button.onclick = async () => {
  const { showModal } = await import('./modal.js');
  showModal();
};
```

### 3. 图表库
```javascript
async function renderChart(data) {
  const Chart = await import('chart.js');
  new Chart(ctx, { data });
}
```

### 4. 富文本编辑器
```javascript
async function initEditor() {
  const { Editor } = await import('tinymce');
  new Editor('#editor');
}
```

## 运行示例

```bash
cd D:\code\std_webpack\09-lazy-loading
npm install
npm start
```

打开浏览器 Network 标签：
1. 初始只加载 `main.bundle.js`
2. 点击按钮时才加载 `print.bundle.js`
3. 观察动态加载的过程

## 最佳实践

### 1. 合理拆分代码
```javascript
// ❌ 不好：过度拆分
import('./tiny-module.js');  // 只有 1KB

// ✅ 好：合理大小的模块
import('./feature-module.js');  // 50KB+
```

### 2. 错误处理
```javascript
async function loadModule() {
  try {
    const module = await import('./module.js');
    return module;
  } catch (err) {
    console.error('Failed to load module', err);
    // 显示错误信息或回退方案
    showErrorMessage('Module loading failed');
  }
}
```

### 3. Loading 状态
```javascript
button.onclick = async () => {
  button.disabled = true;
  button.textContent = 'Loading...';

  try {
    const module = await import('./module.js');
    module.default();
  } finally {
    button.disabled = false;
    button.textContent = 'Click me';
  }
};
```

### 4. 避免重复加载
```javascript
let modulePromise = null;

function getModule() {
  if (!modulePromise) {
    modulePromise = import('./module.js');
  }
  return modulePromise;
}
```

## 性能对比

### 未使用懒加载
```
初始加载：
- main.js: 500KB
- 包含所有功能代码
- 首屏时间：3秒
```

### 使用懒加载后
```
初始加载：
- main.js: 100KB (核心功能)
- 首屏时间：1秒

按需加载：
- feature1.js: 50KB (点击时加载)
- feature2.js: 80KB (点击时加载)
- charts.js: 200KB (需要时加载)
```

## 调试技巧

### 1. 查看加载的 chunks
```javascript
console.log('Chunk loaded:', module);
```

### 2. Network 面板
- 观察 chunk 的加载时机
- 检查文件大小
- 验证 prefetch/preload 标签

### 3. Coverage 工具
Chrome DevTools > Coverage 面板
- 查看未使用的代码
- 识别懒加载机会

## 常见问题

### Q: 何时使用懒加载？
A:
- 大型第三方库（chart.js, moment.js）
- 非首屏功能（模态框、编辑器）
- 路由组件
- 低频功能

### Q: 懒加载会增加请求数吗？
A: 是的，但：
- HTTP/2 多路复用可以并行请求
- 按需加载总体更快
- 可以使用 prefetch 预加载

### Q: 如何选择 chunk 大小？
A:
- 太小：请求过多
- 太大：失去懒加载意义
- 建议：30-200KB 之间

## 工具推荐

1. **webpack-bundle-analyzer** - 分析 bundle 大小
2. **source-map-explorer** - 查看代码占比
3. **Lighthouse** - 性能评分

## 总结

懒加载是性能优化的重要手段：
- 📦 使用 `import()` 动态导入
- ⚡ 减小初始 bundle 体积
- 🎯 按需加载提升性能
- 🔮 使用 prefetch/preload 优化体验
