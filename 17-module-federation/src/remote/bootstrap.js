import Button from './Button';
import { greet } from './utils';

console.log('Remote App Started');
console.log(greet('Remote'));

// 渲染本地组件
const button = Button();
document.body.appendChild(button);

// 添加说明
const info = document.createElement('div');
info.style.cssText = 'margin: 20px; padding: 20px; background: #c8e6c9; border-radius: 4px;';
info.innerHTML = `
  <h2>Module Federation Demo - Remote App</h2>
  <p>📦 Port: 3002</p>
  <p>✅ 本应用暴露: Button, utils</p>
  <p>🌐 可被 Host App 消费</p>
`;
document.body.appendChild(info);
