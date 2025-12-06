import './style.css';
import printMe from './print.js';

console.log('Index module loaded');

function component() {
  const element = document.createElement('div');
  const btn = document.createElement('button');

  element.innerHTML = 'Hello Webpack HMR!';
  element.classList.add('hello');

  btn.innerHTML = 'Click me and check the console!';
  btn.onclick = printMe;

  element.appendChild(btn);

  return element;
}

let element = component();
document.body.appendChild(element);

// HMR 接口
if (module.hot) {
  module.hot.accept('./print.js', function() {
    console.log('Accepting the updated printMe module!');

    // 移除旧按钮
    document.body.removeChild(element);

    // 创建新元素
    element = component();
    document.body.appendChild(element);
  });

  module.hot.accept('./style.css', function() {
    console.log('Accepting the updated style module!');
    // CSS 由 style-loader 自动处理，无需手动更新
  });

  // HMR 状态监听
  module.hot.dispose(function(data) {
    console.log('Module is being disposed');
    // 保存状态
    data.oldElement = element;
  });

  module.hot.addStatusHandler(function(status) {
    console.log('HMR Status:', status);
  });
}

// 显示 HMR 状态
const statusDiv = document.createElement('div');
statusDiv.id = 'hmr-status';
statusDiv.className = 'status';
statusDiv.innerHTML = `
  <h2>HMR 状态</h2>
  <p>HMR 已${module.hot ? '启用 ✅' : '禁用 ❌'}</p>
  <p>修改 print.js 或 style.css 试试看！</p>
  <ul>
    <li>修改 print.js 中的 console.log 内容</li>
    <li>修改 style.css 中的颜色</li>
    <li>观察页面自动更新，无需刷新</li>
  </ul>
`;
document.body.appendChild(statusDiv);

// 计数器示例（保持状态）
let count = 0;
const counterDiv = document.createElement('div');
counterDiv.className = 'counter';

const countDisplay = document.createElement('div');
countDisplay.textContent = `Count: ${count}`;

const incrementBtn = document.createElement('button');
incrementBtn.textContent = '+1';
incrementBtn.onclick = () => {
  count++;
  countDisplay.textContent = `Count: ${count}`;
};

counterDiv.appendChild(countDisplay);
counterDiv.appendChild(incrementBtn);
document.body.appendChild(counterDiv);

// 保存和恢复状态
if (module.hot) {
  // 保存当前状态
  module.hot.dispose((data) => {
    data.count = count;
  });

  // 恢复之前的状态
  if (module.hot.data) {
    count = module.hot.data.count || 0;
    countDisplay.textContent = `Count: ${count}`;
  }
}
