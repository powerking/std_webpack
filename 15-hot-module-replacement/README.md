# 第15章：Hot Module Replacement - 热模块替换

## 学习目标
- 理解 HMR 的工作原理
- 配置 Webpack Dev Server 启用 HMR
- 使用 module.hot API 处理更新
- 保持应用状态

## 什么是 HMR？

**Hot Module Replacement (HMR)** 允许在应用运行时替换、添加或删除模块，无需完全刷新页面。

### HMR vs Live Reload

| 特性 | HMR | Live Reload |
|------|-----|-------------|
| 页面刷新 | ❌ 不刷新 | ✅ 完全刷新 |
| 保持状态 | ✅ 保持 | ❌ 丢失 |
| 更新速度 | ⚡ 快 | 🐢 慢 |
| 开发体验 | 🎯 优秀 | 👍 良好 |

## 启用 HMR

### 1. 配置 webpack.config.js

```javascript
module.exports = {
  devServer: {
    hot: true,  // 启用 HMR
  },
};
```

### 2. 自动启用（推荐）

```bash
webpack serve --hot
```

Webpack 5 默认已启用 HMR，无需额外配置。

## module.hot API

### 检查 HMR 是否可用

```javascript
if (module.hot) {
  // HMR 已启用
  console.log('HMR is enabled');
}
```

### 接受模块更新

```javascript
// 接受当前模块的更新
module.hot.accept();

// 接受特定模块的更新
module.hot.accept('./print.js', function() {
  console.log('print.js has been updated');
  // 处理更新逻辑
});

// 接受多个模块
module.hot.accept(['./module1.js', './module2.js'], function() {
  // 处理更新
});
```

### 拒绝更新

```javascript
// 拒绝当前模块的更新（强制完全刷新）
module.hot.decline();

// 拒绝特定模块的更新
module.hot.decline('./module.js');
```

### 状态管理

```javascript
// 模块被替换前调用
module.hot.dispose(function(data) {
  // 保存状态
  data.oldValue = someValue;
  console.log('Module is being disposed');
});

// 访问保存的数据
if (module.hot.data) {
  console.log('Restoring old value:', module.hot.data.oldValue);
}
```

### 状态监听

```javascript
module.hot.addStatusHandler(function(status) {
  console.log('HMR Status:', status);
  // status 可能的值：
  // 'idle', 'check', 'prepare', 'ready', 'dispose', 'apply', 'abort', 'fail'
});
```

## CSS 热更新

CSS 通过 `style-loader` 自动支持 HMR：

```javascript
module: {
  rules: [
    {
      test: /\.css$/,
      use: ['style-loader', 'css-loader'],
    },
  ],
}
```

修改 CSS 文件，页面样式立即更新，无需手动处理。

## 保持应用状态

### 示例：计数器

```javascript
let count = 0;

function render() {
  document.getElementById('count').textContent = count;
}

// 增加计数
button.onclick = () => {
  count++;
  render();
};

// HMR：保存和恢复状态
if (module.hot) {
  module.hot.dispose((data) => {
    data.count = count;  // 保存状态
  });

  if (module.hot.data) {
    count = module.hot.data.count || 0;  // 恢复状态
  }
}
```

## 运行示例

```bash
cd D:\code\std_webpack\15-hot-module-replacement
npm install
npm start
```

### 测试步骤

1. **启动开发服务器**
   ```bash
   npm start
   ```

2. **修改 print.js**
   - 改变 console.log 的内容
   - 保存文件
   - 观察浏览器控制台，看到 HMR 更新日志
   - 页面没有刷新！

3. **修改 style.css**
   - 改变 `.hello` 的颜色（如改为 `red`）
   - 保存文件
   - 页面样式立即更新，无需刷新

4. **测试状态保持**
   - 点击 +1 按钮几次
   - 修改代码并保存
   - 计数器的值保持不变！

## 框架集成

### React

React 通过 `react-refresh-webpack-plugin` 支持 HMR：

```bash
npm install --save-dev @pmmmwh/react-refresh-webpack-plugin react-refresh
```

```javascript
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');

module.exports = {
  plugins: [
    new ReactRefreshWebpackPlugin(),
  ],
};
```

### Vue

Vue Loader 内置 HMR 支持：

```javascript
module: {
  rules: [
    {
      test: /\.vue$/,
      loader: 'vue-loader',
    },
  ],
}
```

## HMR 工作原理

### 1. 文件监听
```
开发服务器监听文件变化
      ↓
检测到文件修改
      ↓
重新编译模块
```

### 2. WebSocket 通信
```
服务器 ─WebSocket─> 浏览器
      │
      └─> 发送更新通知 (hot-update.json)
```

### 3. 模块替换
```
浏览器接收更新
      ↓
下载新模块 (hot-update.js)
      ↓
module.hot.accept() 处理更新
      ↓
替换旧模块
```

## 调试 HMR

### 1. 查看 HMR 日志

```javascript
// webpack.config.js
devServer: {
  hot: true,
  client: {
    logging: 'verbose',  // 显示详细日志
  },
}
```

### 2. 浏览器控制台

查看 HMR 相关日志：
```
[HMR] Waiting for update signal from WDS...
[HMR] Checking for updates on the server...
[HMR] Updated modules:
[HMR]  - ./src/print.js
[HMR] App is up to date.
```

### 3. 网络面板

查看 WebSocket 连接和 hot-update 文件。

## 常见问题

### Q: HMR 不工作？

检查：
1. `devServer.hot` 是否为 `true`
2. 是否有 `module.hot.accept()`
3. 浏览器控制台是否有错误

### Q: 更新后页面完全刷新？

原因：
- 没有使用 `module.hot.accept()`
- HMR 处理逻辑有错误
- 模块被 decline

### Q: 状态丢失？

使用 `module.hot.dispose` 和 `module.hot.data` 保存/恢复状态。

### Q: CSS 不热更新？

确保使用 `style-loader`，不是 `MiniCssExtractPlugin`。

## 最佳实践

### 1. 合理使用 accept

```javascript
// ✅ 好：接受特定模块
module.hot.accept('./utils.js', () => {
  // 处理更新
});

// ❌ 不好：接受所有更新
module.hot.accept();
```

### 2. 清理副作用

```javascript
module.hot.dispose(() => {
  // 清理定时器
  clearInterval(timer);
  // 移除事件监听
  element.removeEventListener('click', handler);
});
```

### 3. 使用框架工具

- React: react-refresh
- Vue: vue-loader
- Angular: @angularclass/hmr

### 4. 生产环境禁用

```javascript
// HMR 仅用于开发
if (process.env.NODE_ENV === 'development') {
  if (module.hot) {
    module.hot.accept();
  }
}
```

## 性能优势

### 开发效率提升

| 场景 | 无 HMR | 有 HMR | 提升 |
|------|-------|--------|------|
| 修改组件 | 3-5秒 | 0.5秒 | 6-10倍 |
| 调试样式 | 2-3秒 | 0.1秒 | 20-30倍 |
| 保持状态 | ❌ | ✅ | 巨大 |

## 工具推荐

1. **webpack-dev-server** - 内置 HMR
2. **webpack-hot-middleware** - Express 中间件
3. **react-refresh** - React HMR
4. **vue-loader** - Vue HMR

## 总结

HMR 的关键点：
- ⚡ 无需刷新页面即可更新模块
- 🎯 使用 `module.hot.accept()` 处理更新
- 💾 使用 `dispose` 和 `data` 保持状态
- 🔧 CSS 通过 style-loader 自动支持
- 📦 框架有专门的 HMR 工具
- 🚀 显著提升开发效率
