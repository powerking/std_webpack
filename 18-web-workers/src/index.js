// 方式1：使用 worker-loader
import Worker from 'worker-loader!./heavy.worker.js';

// 方式2：Webpack 5 原生支持
// const worker = new Worker(new URL('./heavy.worker.js', import.meta.url));

console.log('Main thread started');

// 创建 UI
const app = document.createElement('div');
app.innerHTML = `
  <h1>Web Workers Demo</h1>
  <div style="margin: 20px 0;">
    <button id="startBtn" style="padding: 10px 20px; font-size: 16px; cursor: pointer;">
      Start Heavy Computation
    </button>
    <button id="stopBtn" style="padding: 10px 20px; font-size: 16px; cursor: pointer; margin-left: 10px;">
      Stop Worker
    </button>
  </div>
  <div id="result" style="margin: 20px 0; padding: 20px; background: #f5f5f5; border-radius: 4px;">
    Click "Start" to begin computation in worker thread
  </div>
  <div id="status" style="margin: 20px 0; padding: 20px; background: #e3f2fd; border-radius: 4px;">
    Status: Ready
  </div>
`;
document.body.appendChild(app);

const resultDiv = document.getElementById('result');
const statusDiv = document.getElementById('status');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');

let worker = null;

// 启动 Worker
startBtn.onclick = () => {
  if (worker) {
    worker.terminate();
  }

  // 创建 Worker 实例
  worker = new Worker();

  statusDiv.innerHTML = 'Status: <span style="color: green;">Worker running...</span>';
  resultDiv.innerHTML = 'Computing...';

  // 监听 Worker 消息
  worker.addEventListener('message', (e) => {
    const { type, data } = e.data;

    if (type === 'progress') {
      resultDiv.innerHTML = `Progress: ${data.percent}% (${data.count} iterations)`;
    } else if (type === 'complete') {
      resultDiv.innerHTML = `
        <h3>Computation Complete!</h3>
        <p>Result: ${data.result}</p>
        <p>Time: ${data.time}ms</p>
        <p>Iterations: ${data.iterations}</p>
      `;
      statusDiv.innerHTML = 'Status: <span style="color: blue;">Complete</span>';
    }
  });

  // 监听错误
  worker.addEventListener('error', (e) => {
    console.error('Worker error:', e);
    resultDiv.innerHTML = `Error: ${e.message}`;
    statusDiv.innerHTML = 'Status: <span style="color: red;">Error</span>';
  });

  // 发送消息给 Worker
  worker.postMessage({ command: 'start', iterations: 1000000 });
};

// 停止 Worker
stopBtn.onclick = () => {
  if (worker) {
    worker.terminate();
    worker = null;
    statusDiv.innerHTML = 'Status: <span style="color: orange;">Stopped</span>';
    resultDiv.innerHTML = 'Worker terminated';
  }
};

// 演示主线程不会被阻塞
let mainThreadCounter = 0;
setInterval(() => {
  mainThreadCounter++;
  const counterDiv = document.getElementById('mainThreadCounter');
  if (counterDiv) {
    counterDiv.textContent = mainThreadCounter;
  }
}, 100);

// 添加计数器显示
const counterDisplay = document.createElement('div');
counterDisplay.style.cssText = 'margin: 20px 0; padding: 20px; background: #c8e6c9; border-radius: 4px;';
counterDisplay.innerHTML = `
  <h3>Main Thread Counter (updates every 100ms)</h3>
  <p style="font-size: 24px; font-weight: bold;">
    Counter: <span id="mainThreadCounter">0</span>
  </p>
  <p style="color: #666;">
    If this counter keeps updating, the main thread is not blocked by worker computation.
  </p>
`;
document.body.appendChild(counterDisplay);

// 添加说明
const info = document.createElement('div');
info.style.cssText = 'margin: 20px 0; padding: 20px; background: #fff3e0; border-radius: 4px;';
info.innerHTML = `
  <h3>How Web Workers Work</h3>
  <ul>
    <li>✅ Run JavaScript in background threads</li>
    <li>✅ Don't block the main thread (UI remains responsive)</li>
    <li>✅ Communicate via messages (postMessage/onmessage)</li>
    <li>✅ No access to DOM</li>
    <li>✅ Perfect for heavy computations</li>
  </ul>
`;
document.body.appendChild(info);
