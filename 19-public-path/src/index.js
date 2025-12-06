console.log('Public Path Demo');

// 运行时设置 publicPath
// __webpack_public_path__ = 'https://cdn.example.com/';

// 动态导入
async function loadModule() {
  const module = await import(/* webpackChunkName: "dynamic" */ './dynamic.js');
  module.default();
}

const app = document.createElement('div');
app.innerHTML = `
  <h1>Public Path Demo</h1>
  <p>Check the network tab to see resource URLs</p>
  <button id="loadBtn">Load Dynamic Module</button>
  <div id="info" style="margin-top: 20px; padding: 20px; background: #f5f5f5;"></div>
`;
document.body.appendChild(app);

// 显示当前 publicPath
const info = document.getElementById('info');
info.innerHTML = `
  <h3>Current Public Path:</h3>
  <code>${__webpack_public_path__ || '(not set)'}</code>
  <h3>Script Source:</h3>
  <code>${document.currentScript ? document.currentScript.src : 'N/A'}</code>
`;

// 动态加载按钮
document.getElementById('loadBtn').onclick = loadModule;
