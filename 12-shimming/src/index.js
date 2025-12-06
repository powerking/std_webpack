// Shimming 示例

console.log('=== Shimming Demo ===');

// 1. ProvidePlugin 示例
// 不需要 import，自动可用
function component() {
  const element = document.createElement('div');

  // _ 和 join 都由 ProvidePlugin 自动提供
  element.innerHTML = join(['Hello', 'webpack', 'shimming'], ' ');

  return element;
}

document.body.appendChild(component());

// 2. Shimming this
// 在某些老旧代码中，this 指向 window
console.log('this:', this); // webpack 中默认是 undefined

// 3. Shimming 全局变量
console.log('Lodash via ProvidePlugin:', _);
console.log('Join function:', join);

// 4. 使用 globals.js 中的导出
import { file, parse } from './globals.js';
console.log('File:', file);
console.log('Parse:', parse('test'));
