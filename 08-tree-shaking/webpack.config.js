const path = require('path');

module.exports = {
  mode: 'production',  // Tree Shaking 只在 production 模式生效
  entry: './src/index.js',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
  },
  optimization: {
    usedExports: true,  // 标记未使用的导出
  },
};
