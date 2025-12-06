# 第17章：Module Federation - 模块联邦

## 学习目标
- 理解 Module Federation 的概念
- 实现微前端架构
- 共享代码和依赖
- 运行时动态加载模块

## 什么是 Module Federation？

**Module Federation（模块联邦）** 是 Webpack 5 的革命性功能，允许多个独立的构建形成一个应用，实现真正的微前端架构。

### 核心概念

- **Host（宿主）**: 消费远程模块的应用
- **Remote（远程）**: 暴露模块供其他应用使用
- **Shared（共享）**: 多个应用共享的依赖

---

## 基础配置

### Remote 应用（暴露模块）

```javascript
const { ModuleFederationPlugin } = require('webpack').container;

module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: 'remote',                    // 应用名称
      filename: 'remoteEntry.js',        // 入口文件名

      exposes: {
        './Button': './src/Button.js',   // 暴露 Button 组件
        './utils': './src/utils.js',     // 暴露工具函数
      },

      shared: {
        lodash: { singleton: true },     // 共享 lodash
      },
    }),
  ],
};
```

### Host 应用（消费模块）

```javascript
new ModuleFederationPlugin({
  name: 'host',
  filename: 'remoteEntry.js',

  remotes: {
    remote: 'remote@http://localhost:3002/remoteEntry.js',  // 远程应用地址
  },

  shared: {
    lodash: { singleton: true },
  },
}),
```

---

## 使用远程模块

### 1. 动态导入

```javascript
// 异步加载远程组件
const Button = await import('remote/Button');

// 使用组件
const button = Button.default();
document.body.appendChild(button);
```

### 2. Bootstrap 模式

为了确保共享依赖正确加载，使用 bootstrap 模式：

```javascript
// index.js
import('./bootstrap');

// bootstrap.js
import Button from 'remote/Button';
// 正常使用
```

---

## Shared 配置

### 1. 基础共享

```javascript
shared: {
  lodash: {},  // 简单共享
}
```

### 2. 单例模式

```javascript
shared: {
  react: {
    singleton: true,  // 确保只有一个 React 实例
    requiredVersion: '^18.0.0',
  },
}
```

### 3. 严格版本

```javascript
shared: {
  lodash: {
    singleton: true,
    strictVersion: true,        // 严格版本匹配
    requiredVersion: '^4.17.0',
  },
}
```

### 4. 急切加载

```javascript
shared: {
  react: {
    eager: true,  // 立即加载，不异步
  },
}
```

---

## 运行示例

### 启动应用

```bash
cd D:\code\std_webpack\17-module-federation
npm install

# 终端 1：启动 Remote 应用
npm run start:remote
# 访问 http://localhost:3002

# 终端 2：启动 Host 应用
npm run start:host
# 访问 http://localhost:3001
```

### 测试步骤

1. 先启动 Remote (3002)
2. 再启动 Host (3001)
3. Host 会自动加载 Remote 的组件
4. 修改 Remote 的代码，Host 会实时更新

---

## 实际应用场景

### 1. 微前端架构

```
                 Shell App (Host)
                       |
        ┌──────────────┼──────────────┐
        |              |              |
    App1 (Remote)  App2 (Remote)  App3 (Remote)
     (Team A)       (Team B)       (Team C)
```

每个团队独立开发、部署自己的应用。

### 2. 组件库共享

```javascript
// design-system (Remote)
exposes: {
  './Button': './components/Button',
  './Input': './components/Input',
  './Modal': './components/Modal',
}

// app1, app2, app3 (Hosts)
remotes: {
  designSystem: 'design_system@https://cdn.com/design-system.js',
}
```

### 3. 按需加载功能模块

```javascript
// 主应用
async function loadDashboard() {
  const Dashboard = await import('analytics/Dashboard');
  render(<Dashboard />);
}

// 只有访问 dashboard 时才加载
```

---

## 高级配置

### 1. 双向通信

Host 和 Remote 可以互相暴露和消费：

```javascript
// App A
exposes: { './Header': './Header' },
remotes: { appB: 'appB@...' },

// App B
exposes: { './Footer': './Footer' },
remotes: { appA: 'appA@...' },
```

### 2. 版本控制

```javascript
shared: {
  'my-lib': {
    requiredVersion: deps['my-lib'],  // 从 package.json 读取
    strictVersion: false,             // 允许版本不匹配
  },
}
```

### 3. 运行时容器

```javascript
const container = await __webpack_init_sharing__('default');
const factory = await container.get('./Component');
const Component = factory();
```

---

## 与微前端框架对比

| 特性 | Module Federation | Single-SPA | qiankun |
|------|------------------|------------|---------|
| 构建工具 | Webpack 5 | 任意 | 任意 |
| 学习曲线 | 中等 | 较陡 | 中等 |
| 依赖共享 | ✅ 自动 | ❌ 手动 | ⚠️ 部分 |
| 运行时加载 | ✅ | ✅ | ✅ |
| TypeScript | ✅ | ✅ | ✅ |

---

## 最佳实践

### 1. 版本管理

```javascript
// package.json
{
  "dependencies": {
    "react": "18.2.0",  // 固定版本
    "react-dom": "18.2.0"
  }
}

// webpack.config.js
shared: {
  react: {
    singleton: true,
    requiredVersion: deps.react,  // 使用 package.json 的版本
  },
}
```

### 2. 错误处理

```javascript
async function loadRemoteComponent() {
  try {
    const Component = await import('remote/Component');
    return Component.default;
  } catch (err) {
    console.error('Failed to load remote component:', err);
    // 返回降级组件
    return FallbackComponent;
  }
}
```

### 3. 类型定义

```typescript
// remoteTypes.d.ts
declare module 'remote/Button' {
  const Button: React.FC;
  export default Button;
}
```

### 4. 开发/生产环境

```javascript
remotes: {
  remote: process.env.NODE_ENV === 'production'
    ? 'remote@https://cdn.com/remote.js'
    : 'remote@http://localhost:3002/remoteEntry.js',
}
```

---

## 常见问题

### Q: remoteEntry.js 404？
A: 确保 Remote 应用已启动并可访问。

### Q: 依赖版本冲突？
A: 使用 `singleton: true` 确保只有一个版本。

### Q: 如何调试？
A:
1. Chrome DevTools > Network 查看模块加载
2. 检查 `window.remote` 全局变量
3. 使用 `console.log` 追踪加载过程

### Q: 性能如何？
A:
- 初始加载：+200-500ms（加载 remoteEntry）
- 后续加载：缓存生效，几乎无影响

---

## React 集成示例

```javascript
// Remote - 暴露 React 组件
exposes: {
  './App': './src/App.jsx',
}

shared: {
  react: { singleton: true },
  'react-dom': { singleton: true },
}

// Host - 使用 React.lazy
const RemoteApp = React.lazy(() => import('remote/App'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RemoteApp />
    </Suspense>
  );
}
```

---

## Vue 集成示例

```javascript
// Remote - 暴露 Vue 组件
exposes: {
  './Button': './src/components/Button.vue',
}

shared: {
  vue: { singleton: true },
}

// Host - 动态加载
const Button = defineAsyncComponent(() => import('remote/Button'));
```

---

## 总结

Module Federation 的关键点：
- 🏗️ 实现真正的微前端架构
- 📦 运行时动态加载模块
- 🤝 自动共享依赖
- 🚀 独立部署和开发
- 🔧 配置简单，功能强大
- ⚡ 支持任何 JavaScript 框架
