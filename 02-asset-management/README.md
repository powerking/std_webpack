# 第2章：Asset Management - 资源管理

## 学习目标
- 学习如何加载 CSS 文件
- 学习如何加载图片资源
- 学习如何加载字体文件
- 理解 Webpack 的 Loader 机制

## 新增概念

### Module Rules (模块规则)
```javascript
module: {
  rules: [
    {
      test: /\.css$/i,           // 匹配 .css 文件
      use: ['style-loader', 'css-loader'],  // 使用的 loader
    }
  ]
}
```

### Loader 处理顺序
- **从右到左**（或从下到上）执行
- `css-loader`：解析 CSS 文件中的 `@import` 和 `url()`
- `style-loader`：将 CSS 注入到 DOM 中

### Asset Modules (资源模块)
Webpack 5 内置了资源模块类型：
- `asset/resource`：发送单独的文件并导出 URL
- `asset/inline`：导出资源的 data URI
- `asset/source`：导出资源的源代码
- `asset`：自动选择（小于 8kb 用 inline，否则用 resource）

## 运行步骤

```bash
cd D:\code\std_webpack\02-asset-management
npm install
npm run build
```

打开 `dist/index.html` 查看效果。

## 注意事项

1. **图片和字体文件**：需要你自己准备或创建占位文件
   - `src/icon.png` - 任意 PNG 图片
   - `src/my-font.woff` / `src/my-font.woff2` - 字体文件（可选）

2. **样式注入**：style-loader 会将 CSS 动态注入到 `<style>` 标签中

## 下一步
学习第3章：Output Management（输出管理）
