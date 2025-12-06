# 第5章：Production - 生产环境

## 学习目标
- 区分开发和生产环境配置
- 使用 webpack-merge 合并配置
- 理解生产环境优化

## 新增概念

### 1. 配置分离
将配置分为三个文件：
- `webpack.common.js`：公共配置
- `webpack.dev.js`：开发环境配置
- `webpack.prod.js`：生产环境配置

### 2. webpack-merge
```javascript
const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');

module.exports = merge(common, {
  mode: 'production',
  // 生产环境特定配置
});
```

### 3. 开发 vs 生产环境差异

| 配置项 | 开发环境 | 生产环境 |
|-------|---------|---------|
| mode | development | production |
| devtool | inline-source-map | source-map |
| 代码压缩 | ❌ | ✅ |
| Tree Shaking | ❌ | ✅ |
| 运行速度 | 快速编译 | 优化体积 |

### 4. 环境变量
```javascript
if (process.env.NODE_ENV !== 'production') {
  console.log('Development mode');
}
```

### 5. 生产环境自动优化

当 `mode: 'production'` 时，Webpack 自动启用：
- **代码压缩**：使用 TerserPlugin
- **Tree Shaking**：移除未使用的代码
- **作用域提升**：减少函数声明
- **模块串联**：将多个模块合并

## 项目结构
```
05-production/
├── src/
│   └── index.js
├── webpack.common.js    # 公共配置
├── webpack.dev.js       # 开发配置
├── webpack.prod.js      # 生产配置
└── package.json
```

## 运行步骤

### 开发环境
```bash
cd D:\code\std_webpack\05-production
npm install
npm start
```

### 生产构建
```bash
npm run build
```

## 对比输出

### 开发环境（dev）
- 包含完整的源码映射
- 代码未压缩，易于调试
- 文件较大
- 编译速度快

### 生产环境（prod）
- 代码压缩混淆
- 移除 console.log
- 文件体积小
- 优化加载性能

## 最佳实践

1. **开发时使用 dev 配置**，快速开发和调试
2. **发布前使用 prod 配置**，优化性能
3. **使用环境变量**区分环境特定代码
4. **分离配置文件**便于维护
