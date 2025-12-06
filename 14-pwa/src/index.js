import _ from 'lodash';

console.log('PWA Application Started');

function component() {
  const element = document.createElement('div');

  element.innerHTML = _.join(['Hello', 'PWA', 'with', 'Webpack'], ' ');
  element.classList.add('hello');

  return element;
}

document.body.appendChild(component());

// 注册 Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/service-worker.js')
      .then((registration) => {
        console.log('SW registered: ', registration);
        showNotification('Service Worker 已注册!', 'success');
      })
      .catch((registrationError) => {
        console.log('SW registration failed: ', registrationError);
        showNotification('Service Worker 注册失败', 'error');
      });
  });
}

// 添加安装提示
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  console.log('beforeinstallprompt event fired');
  e.preventDefault();
  deferredPrompt = e;
  showInstallButton();
});

function showInstallButton() {
  const installButton = document.createElement('button');
  installButton.textContent = '安装 PWA 应用';
  installButton.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    padding: 12px 24px;
    background: #4285f4;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 16px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.3);
  `;

  installButton.addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`User response: ${outcome}`);
      deferredPrompt = null;
      installButton.remove();
    }
  });

  document.body.appendChild(installButton);
}

// 检测在线/离线状态
window.addEventListener('online', () => {
  showNotification('已连接到网络', 'success');
});

window.addEventListener('offline', () => {
  showNotification('网络已断开（离线模式）', 'warning');
});

// 显示通知
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 16px;
    background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#ff9800'};
    color: white;
    border-radius: 4px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.3);
    z-index: 1000;
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// 添加样式
const style = document.createElement('style');
style.textContent = `
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    padding: 40px;
    max-width: 800px;
    margin: 0 auto;
  }
  .hello {
    font-size: 32px;
    font-weight: bold;
    color: #4285f4;
    margin-bottom: 20px;
  }
  .status {
    margin-top: 20px;
    padding: 16px;
    background: #f5f5f5;
    border-radius: 4px;
  }
`;
document.head.appendChild(style);

// 显示 PWA 状态
const statusDiv = document.createElement('div');
statusDiv.className = 'status';
statusDiv.innerHTML = `
  <h2>PWA 状态</h2>
  <p>Service Worker: ${'serviceWorker' in navigator ? '✅ 支持' : '❌ 不支持'}</p>
  <p>在线状态: ${navigator.onLine ? '✅ 在线' : '❌ 离线'}</p>
  <p>安装状态: ${window.matchMedia('(display-mode: standalone)').matches ? '✅ 已安装' : '⏳ 未安装'}</p>
`;
document.body.appendChild(statusDiv);
