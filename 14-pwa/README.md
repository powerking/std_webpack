# 第14章：Progressive Web Application - PWA

## 学习目标
- 理解 PWA 的概念和优势
- 使用 Workbox 生成 Service Worker
- 实现离线缓存策略
- 添加"添加到主屏幕"功能

## 什么是 PWA？

**Progressive Web Application (渐进式 Web 应用)** 是一种 Web 应用，具有类似原生应用的体验。

### PWA 特点
- 📱 **可安装** - 添加到主屏幕
- 🔌 **离线工作** - Service Worker 缓存
- 🚀 **快速加载** - 缓存策略优化
- 🔄 **后台同步** - 离线时记录操作
- 🔔 **推送通知** - 消息推送
- 📲 **响应式** - 适配各种设备

## Workbox

Workbox 是 Google 提供的 Service Worker 工具库，简化 PWA 开发。

### 安装

```bash
npm install --save-dev workbox-webpack-plugin
```

### 基础配置

```javascript
const WorkboxPlugin = require('workbox-webpack-plugin');

module.exports = {
  plugins: [
    new WorkboxPlugin.GenerateSW({
      clientsClaim: true,    // Service Worker 激活后立即获取控制权
      skipWaiting: true,     // 跳过等待，立即激活
    }),
  ],
};
```

## 缓存策略

### 1. CacheFirst（缓存优先）

```javascript
runtimeCaching: [
  {
    urlPattern: /\.(?:png|jpg|jpeg|svg)$/,
    handler: 'CacheFirst',  // 优先使用缓存
    options: {
      cacheName: 'images',
      expiration: {
        maxEntries: 10,              // 最多缓存 10 个
        maxAgeSeconds: 30 * 24 * 60 * 60, // 30 天
      },
    },
  },
]
```

**适用**：图片、字体等不常变化的资源

### 2. NetworkFirst（网络优先）

```javascript
{
  urlPattern: /^https:\/\/api\.example\.com/,
  handler: 'NetworkFirst',  // 优先请求网络
  options: {
    cacheName: 'api',
    networkTimeoutSeconds: 3,  // 3秒超时后使用缓存
    expiration: {
      maxEntries: 50,
      maxAgeSeconds: 5 * 60,  // 5 分钟
    },
  },
}
```

**适用**：API 请求，需要最新数据

### 3. StaleWhileRevalidate（过时同时重新验证）

```javascript
{
  urlPattern: /\.css$/,
  handler: 'StaleWhileRevalidate',  // 返回缓存，同时更新
  options: {
    cacheName: 'css-cache',
  },
}
```

**适用**：CSS、JS 文件，平衡性能和更新

### 4. NetworkOnly（仅网络）

```javascript
{
  urlPattern: /\/auth\//,
  handler: 'NetworkOnly',  // 总是请求网络
}
```

**适用**：登录、支付等敏感操作

### 5. CacheOnly（仅缓存）

```javascript
{
  urlPattern: /\/offline\.html$/,
  handler: 'CacheOnly',  // 只使用缓存
}
```

**适用**：离线页面

## 注册 Service Worker

```javascript
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js')
      .then(registration => {
        console.log('SW registered:', registration);
      })
      .catch(error => {
        console.log('SW registration failed:', error);
      });
  });
}
```

## 离线体验

### 1. 检测在线/离线

```javascript
window.addEventListener('online', () => {
  console.log('网络已连接');
});

window.addEventListener('offline', () => {
  console.log('网络已断开');
});

// 当前状态
if (navigator.onLine) {
  console.log('在线');
} else {
  console.log('离线');
}
```

### 2. 离线页面

```javascript
new WorkboxPlugin.GenerateSW({
  navigateFallback: '/offline.html',  // 离线时的回退页面
  navigateFallbackDenylist: [/^\/_/, /\/[^\/]+\.[^\/]+$/],
}),
```

## 添加到主屏幕

### 1. Web App Manifest

创建 `manifest.json`：

```json
{
  "name": "My PWA App",
  "short_name": "PWA",
  "description": "A Progressive Web Application",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#4285f4",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### 2. 在 HTML 中引用

```html
<link rel="manifest" href="/manifest.json">
<meta name="theme-color" content="#4285f4">
```

### 3. 监听安装事件

```javascript
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  // 显示安装按钮
  showInstallButton();
});

function installApp() {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        console.log('User accepted the install prompt');
      }
      deferredPrompt = null;
    });
  }
}
```

## 运行示例

```bash
cd D:\code\std_webpack\14-pwa
npm install
npm run build

# 使用 http-server 测试 PWA
npm run serve
# 访问 http://localhost:8080
```

### 测试步骤

1. **构建项目**
   ```bash
   npm run build
   ```

2. **启动服务器**
   ```bash
   npm run serve
   ```

3. **Chrome DevTools 测试**
   - F12 打开开发者工具
   - Application 标签
   - Service Workers 查看注册状态
   - Cache Storage 查看缓存内容

4. **测试离线模式**
   - Network 标签选择 Offline
   - 刷新页面，验证离线可用

5. **测试安装**
   - Chrome 地址栏会显示安装图标
   - 点击安装，添加到桌面

## PWA 检查清单

### 必需条件
- ✅ HTTPS（或 localhost）
- ✅ Service Worker
- ✅ Web App Manifest
- ✅ 至少一个 Icon（192x192）
- ✅ 响应式设计

### 推荐功能
- ⭐ 离线支持
- ⭐ 快速加载（< 3秒）
- ⭐ 平滑的动画
- ⭐ 推送通知
- ⭐ 后台同步

## Lighthouse 审计

### 使用 Chrome Lighthouse

1. 打开 DevTools
2. Lighthouse 标签
3. 选择 PWA 类别
4. 点击 Generate report

### 评分标准
- ✅ 可安装
- ✅ PWA 优化
- ✅ 离线功能
- ✅ 性能指标

## 常见问题

### Q: Service Worker 不更新？

```javascript
// 强制更新
navigator.serviceWorker.register('/sw.js').then(reg => {
  reg.update();
});

// Workbox 配置
new WorkboxPlugin.GenerateSW({
  skipWaiting: true,      // 立即激活
  clientsClaim: true,     // 立即控制页面
})
```

### Q: 如何调试 Service Worker？

- Chrome DevTools > Application > Service Workers
- 查看日志：console.log 会显示在 DevTools
- 使用 Workbox.debug

### Q: 缓存太多？

```javascript
// 清理旧缓存
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== 'current-cache') {
            return caches.delete(cache);
          }
        })
      );
    })
  );
});
```

## 最佳实践

1. **缓存策略选择**
   - 静态资源：CacheFirst
   - API：NetworkFirst
   - 混合：StaleWhileRevalidate

2. **版本控制**
   ```javascript
   const VERSION = 'v1.0.0';
   const CACHE_NAME = `my-pwa-${VERSION}`;
   ```

3. **预缓存关键资源**
   ```javascript
   new WorkboxPlugin.InjectManifest({
     swSrc: './src/sw.js',
     swDest: 'sw.js',
   })
   ```

4. **监控性能**
   - 使用 Lighthouse
   - 监控缓存命中率
   - 跟踪离线使用情况

## 工具推荐

1. **Workbox** - Service Worker 工具库
2. **Lighthouse** - PWA 审计工具
3. **PWA Builder** - PWA 生成器
4. **Manifest Generator** - manifest.json 生成器

## 总结

PWA 的关键要素：
- 🔧 使用 Workbox 生成 Service Worker
- 📦 合理的缓存策略
- 📱 Web App Manifest
- 🔌 离线支持
- ⚡ 快速加载
- ✅ Lighthouse 审计通过
