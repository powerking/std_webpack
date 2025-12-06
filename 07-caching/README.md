# 第7章：Caching - 缓存优化

## 学习目标
- 理解浏览器缓存机制
- 使用 contenthash 实现持久化缓存
- 提取 runtime 代码
- 优化长期缓存策略

## 缓存问题

### 问题场景
```javascript
// 固定文件名
output: {
  filename: 'bundle.js'
}
```

**问题**：
1. 浏览器缓存 `bundle.js`
2. 你更新了代码
3. 用户访问时仍然使用旧缓存
4. 看不到更新内容

## 解决方案：Content Hash

### 1. 使用 [contenthash]

```javascript
output: {
  filename: '[name].[contenthash].js',
}
```

**效果**：
- 第一次构建：`main.abc123.js`
- 修改代码后：`main.def456.js`（hash 变化）
- 未修改的文件：hash 不变，继续使用缓存

### 2. Hash 类型对比

| Hash 类型 | 特点 | 使用场景 |
|----------|------|---------|
| `[hash]` | 整个项目的 hash，任何文件变化都会改变 | 不推荐 |
| `[chunkhash]` | 基于 entry 的 hash | 多入口项目 |
| `[contenthash]` | 基于文件内容的 hash（推荐） | 最精确，推荐使用 |

### 3. Hash 长度控制

```javascript
output: {
  filename: '[name].[contenthash:8].js',  // 只保留 8 位
}
```

## 提取 Runtime

### 问题
修改 `src/index.js`，结果 `vendor.js` 的 hash 也变了！

**原因**：Webpack 的 runtime 代码包含了模块映射关系

### 解决方案

```javascript
optimization: {
  runtimeChunk: 'single',  // 提取 runtime 到单独文件
}
```

**效果**：
- `runtime.abc123.js` - runtime 代码
- `vendors.def456.js` - 第三方库（hash 稳定）
- `main.xyz789.js` - 业务代码

## Module IDs 优化

### 问题
添加新模块后，其他模块的 hash 可能改变

### 解决方案

```javascript
optimization: {
  moduleIds: 'deterministic',  // 使用确定性的模块 ID
}
```

**效果**：模块 ID 基于模块路径生成，更稳定

## 完整配置示例

```javascript
module.exports = {
  mode: 'production',
  output: {
    filename: '[name].[contenthash:8].js',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
  },
  optimization: {
    moduleIds: 'deterministic',     // 稳定的模块 ID
    runtimeChunk: 'single',         // 提取 runtime
    splitChunks: {
      cacheGroups: {
        vendor: {
          test: /[\\/]node_modules[\\/]/,
          name: 'vendors',
          chunks: 'all',
        },
      },
    },
  },
};
```

## 运行测试

```bash
cd D:\code\std_webpack\07-caching
npm install

# 第一次构建
npm run build
# 记录生成的文件名和 hash

# 修改 src/print.js 的内容
# 第二次构建
npm run build
# 对比：只有 main 和 runtime 的 hash 变化，vendors 不变
```

## 缓存策略建议

### 文件类型与缓存时间

| 文件类型 | 缓存时间 | 说明 |
|---------|---------|------|
| `index.html` | 不缓存或短时间 | 入口文件，需要及时更新 |
| `[contenthash].js` | 1年 | 内容变化 hash 就变，可以长期缓存 |
| `[contenthash].css` | 1年 | 同上 |
| 图片/字体 | 1年 | 通常不变 |

### HTTP 缓存头配置

```
# Apache .htaccess
<filesMatch "\.(html)$">
  Header set Cache-Control "no-cache, must-revalidate"
</filesMatch>

<filesMatch "\.(js|css)$">
  Header set Cache-Control "max-age=31536000, immutable"
</filesMatch>
```

```nginx
# Nginx
location ~* \.html$ {
  expires -1;
}

location ~* \.(js|css)$ {
  expires 1y;
  add_header Cache-Control "immutable";
}
```

## 验证缓存效果

1. **第一次部署**
   - `vendors.abc123.js`
   - `main.def456.js`
   - `runtime.xyz789.js`

2. **修改业务代��**
   - `vendors.abc123.js` ✅ hash 不变，继续缓存
   - `main.ghi012.js` 🔄 hash 变化，下载新文件
   - `runtime.jkl345.js` 🔄 hash 变化

3. **用户体验**
   - 只下载变化的文件
   - 未变化的继续使用缓存
   - 加载速度更快

## 最佳实践总结

1. ✅ 使用 `[contenthash]` 作为文件名
2. ✅ 提取 `runtimeChunk`
3. ✅ 使用 `moduleIds: 'deterministic'`
4. ✅ 分离第三方库到 vendor bundle
5. ✅ 配置合理的 HTTP 缓存头
6. ✅ HTML 文件不缓存或短时间缓存

## 下一步
学习第8章：Tree Shaking（摇树优化）
