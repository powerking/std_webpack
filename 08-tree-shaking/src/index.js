// 只导入需要的函数
import { cube } from './math.js';

function component() {
  const element = document.createElement('pre');
  element.innerHTML = [
    'Hello webpack!',
    '5 cubed is equal to ' + cube(5)
  ].join('\n\n');

  return element;
}

document.body.appendChild(component());

// 注意：我们没有使用 square 函数
// Tree Shaking 会将它从最终 bundle 中移除
