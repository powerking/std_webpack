# 第18章：Web Workers - Web 工作线程

## 学习目标
- 理解 Web Workers 的作用
- 使用 Webpack 打包 Worker
- 实现主线程与 Worker 通信
- 优化应用性能

## 什么是 Web Workers？

**Web Workers** 允许在后台线程运行 JavaScript，不阻塞主线程（UI 线程）。

### 优势
- ✅ 不阻塞 UI，保持页面响应
- ✅ 利用多核 CPU
- ✅ 适合耗时计算
- ✅ 简单的消息通信

### 限制
- ❌ 无法访问 DOM
- ❌ 无法访问 window 对象
- ❌ 数据传递通过拷贝（非共享）

---

## Webpack 配置

### 方式1：worker-loader（推荐）

```bash
npm install --save-dev worker-loader
```

```javascript
module: {
  rules: [
    {
      test: /\.worker\.js$/,
      use: { loader: 'worker-loader' },
    },
  ],
}
```

使用：
```javascript
import Worker from 'worker-loader!./my.worker.js';
const worker = new Worker();
```

### 方式2：Webpack 5 原生支持

```javascript
const worker = new Worker(
  new URL('./my.worker.js', import.meta.url)
);
```

无需额外配置！

---

## 创建 Worker

### Worker 文件（heavy.worker.js）

```javascript
// 监听主线程消息
self.addEventListener('message', (e) => {
  const { data } = e;

  // 执行计算
  const result = heavyComputation(data);

  // 发送结果回主线程
  self.postMessage({ result });
});

function heavyComputation(data) {
  // 耗时操作
  let sum = 0;
  for (let i = 0; i < 1000000000; i++) {
    sum += Math.sqrt(i);
  }
  return sum;
}
```

---

## 主线程使用 Worker

```javascript
// 创建 Worker
const worker = new Worker();

// 监听 Worker 消息
worker.addEventListener('message', (e) => {
  console.log('Result from worker:', e.data);
});

// 监听错误
worker.addEventListener('error', (e) => {
  console.error('Worker error:', e);
});

// 发送消息给 Worker
worker.postMessage({ data: 'some data' });

// 终止 Worker
worker.terminate();
```

---

## 消息通信

### 主线程 → Worker

```javascript
// 主线程
worker.postMessage({
  command: 'calculate',
  data: [1, 2, 3, 4, 5],
});
```

### Worker → 主线程

```javascript
// Worker
self.postMessage({
  result: 42,
  status: 'complete',
});
```

### 传输类型

支持的数据类型：
- ✅ 基本类型（number, string, boolean）
- ✅ 对象和数组（结构化克隆）
- ✅ ArrayBuffer（可转移所有权）
- ❌ 函数
- ❌ DOM 节点

---

## Transferable Objects（可转移对象）

对于大数据（如 ArrayBuffer），使用转移而非拷贝：

```javascript
// 主线程
const buffer = new ArrayBuffer(1024 * 1024);  // 1MB
worker.postMessage(
  { buffer },
  [buffer]  // 转移所有权，零拷贝
);
// buffer 在主线程中不再可用

// Worker
self.addEventListener('message', (e) => {
  const { buffer } = e.data;
  // 现在 buffer 属于 Worker
});
```

**性能提升**：传输 1MB 数据从 ~100ms 降到 ~1ms

---

## 实际应用场景

### 1. 图片处理

```javascript
// image.worker.js
self.addEventListener('message', (e) => {
  const { imageData } = e.data;

  // 图片滤镜处理
  for (let i = 0; i < imageData.data.length; i += 4) {
    // 转灰度
    const avg = (imageData.data[i] + imageData.data[i+1] + imageData.data[i+2]) / 3;
    imageData.data[i] = avg;
    imageData.data[i+1] = avg;
    imageData.data[i+2] = avg;
  }

  self.postMessage({ imageData }, [imageData.data.buffer]);
});
```

### 2. 数据处理

```javascript
// data.worker.js
self.addEventListener('message', (e) => {
  const { data } = e.data;

  // 排序大数组
  const sorted = data.sort((a, b) => a - b);

  // 计算统计信息
  const stats = {
    min: Math.min(...sorted),
    max: Math.max(...sorted),
    avg: sorted.reduce((a, b) => a + b) / sorted.length,
  };

  self.postMessage({ sorted, stats });
});
```

### 3. 加密解密

```javascript
// crypto.worker.js
import CryptoJS from 'crypto-js';

self.addEventListener('message', (e) => {
  const { action, data, key } = e.data;

  let result;
  if (action === 'encrypt') {
    result = CryptoJS.AES.encrypt(data, key).toString();
  } else {
    result = CryptoJS.AES.decrypt(data, key).toString(CryptoJS.enc.Utf8);
  }

  self.postMessage({ result });
});
```

### 4. 实时计算

```javascript
// calc.worker.js
self.addEventListener('message', (e) => {
  const { numbers } = e.data;

  // 复杂计算
  const result = numbers.map(n => {
    return fibonacci(n);  // 斐波那契数列
  });

  self.postMessage({ result });
});
```

---

## 运行示例

```bash
cd D:\code\std_webpack\18-web-workers
npm install
npm start
```

### 测试步骤

1. 点击 "Start Heavy Computation"
2. 观察主线程计数器继续更新（UI 不阻塞）
3. Worker 完成后显示结果
4. 点击 "Stop Worker" 终止计算

---

## 共享 Worker（Shared Workers）

多个页面/窗口共享一个 Worker：

```javascript
// shared.worker.js
const connections = [];

self.addEventListener('connect', (e) => {
  const port = e.ports[0];
  connections.push(port);

  port.addEventListener('message', (e) => {
    // 广播给所有连接
    connections.forEach(p => {
      p.postMessage(e.data);
    });
  });

  port.start();
});
```

使用：
```javascript
const worker = new SharedWorker('shared.worker.js');
worker.port.postMessage('Hello');
worker.port.addEventListener('message', (e) => {
  console.log(e.data);
});
```

---

## Service Workers

用于 PWA，拦截网络请求：

```javascript
// service-worker.js
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then(response => {
      return response || fetch(e.request);
    })
  );
});
```

**注意**：Service Workers 是特殊类型的 Worker，参见第14章 PWA。

---

## 调试 Workers

### Chrome DevTools

1. Sources 标签 > Threads 面板
2. 可以看到所有 Worker 线程
3. 可以设置断点和查看变量

### Console

```javascript
// Worker 中
console.log('From worker');  // 显示在 DevTools Console
```

---

## 最佳实践

### 1. 适用场景

✅ **适合使用 Worker**：
- 图像/视频处理
- 大数据排序/过滤
- 加密解密
- 复杂计算
- 大文件解析

❌ **不适合使用 Worker**：
- 简单计算（创建开销大于收益）
- 需要频繁与主线程通信
- 需要 DOM 操作

### 2. 错误处理

```javascript
worker.addEventListener('error', (e) => {
  console.error('Worker error:', {
    message: e.message,
    filename: e.filename,
    lineno: e.lineno,
  });
});
```

### 3. 资源清理

```javascript
// 不再需要时终止 Worker
worker.terminate();
worker = null;
```

### 4. Worker 池

管理多个 Worker：

```javascript
class WorkerPool {
  constructor(workerPath, poolSize = 4) {
    this.workers = [];
    for (let i = 0; i < poolSize; i++) {
      this.workers.push(new Worker(workerPath));
    }
    this.currentIndex = 0;
  }

  getWorker() {
    const worker = this.workers[this.currentIndex];
    this.currentIndex = (this.currentIndex + 1) % this.workers.length;
    return worker;
  }

  terminateAll() {
    this.workers.forEach(w => w.terminate());
  }
}
```

---

## 性能对比

### 无 Worker（阻塞主线程）

```
重计算开始
  ↓
UI 冻结 5秒  ❌
  ↓
计算完成
UI 恢复响应
```

### 使用 Worker（不阻塞）

```
重计算开始（Worker 线程）
  ↓
UI 保持响应  ✅
  ↓
计算完成
显示结果
```

---

## 常见问题

### Q: Worker 中能用 npm 包吗？
A: 可以！Webpack 会打包依赖。

### Q: Worker 之间能通信吗？
A: 不能直接通信，需要通过主线程中转。

### Q: Worker 数量限制？
A: 浏览器通常限制 ~20 个 Worker，但建议不超过 CPU 核心数。

### Q: Worker 能访问 localStorage？
A: 不能。可以通过主线程读取后传递给 Worker。

---

## 工具推荐

1. **Comlink** - 简化 Worker 通信
2. **Workerize** - 自动将函数包装为 Worker
3. **Workbox** - Service Worker 工具库

---

## 总结

Web Workers 的关键点：
- 🚀 后台线程，不阻塞 UI
- 💬 消息通信（postMessage）
- 🔧 Webpack 原生支持
- ⚡ 适合耗时计算
- 📦 可以使用 npm 包
- 🎯 提升应用性能和响应性
