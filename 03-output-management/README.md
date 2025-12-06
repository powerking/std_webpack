# 第3章：Output Management - 输出管理

## 学习目标
- 学习多入口配置
- 使用 HtmlWebpackPlugin 自动生成 HTML
- 理解 output.clean 清理输出目录

## 新增概念

### 多入口配置
```javascript
entry: {
  index: './src/index.js',
  print: './src/print.js',
}
```

### 动态输出文件名
```javascript
output: {
  filename: '[name].bundle.js',  // [name] 会被替换为入口名称
}
```

输出结果：
- `index.bundle.js`
- `print.bundle.js`

### HtmlWebpackPlugin
自动生成 HTML 文件并注入所有生成的 bundle：

```javascript
plugins: [
  new HtmlWebpackPlugin({
    title: 'Output Management',
  }),
]
```

### 清理输出目录
```javascript
output: {
  clean: true,  // 每次构建前清理 dist 目录
}
```

## 运行步骤
```bash
cd D:\code\std_webpack\03-output-management
npm install
npm run build
```

查看 `dist/index.html`，会自动引入所有 bundle。

## 下一步
学习第4章：Development（开发环境）
