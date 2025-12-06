import Header from './Header';

console.log('Host App Started');

// 渲染本地组件
const header = Header();
document.body.appendChild(header);

// 动态加载远程组件
async function loadRemoteButton() {
  try {
    const { default: Button } = await import('remote/Button');
    const button = Button();
    document.body.appendChild(button);
  } catch (err) {
    console.error('Failed to load remote Button:', err);
  }
}

// 加载远程工具函数
async function loadRemoteUtils() {
  try {
    const { greet } = await import('remote/utils');
    console.log(greet('Module Federation'));
  } catch (err) {
    console.error('Failed to load remote utils:', err);
  }
}

loadRemoteButton();
loadRemoteUtils();

// 添加说明
const info = document.createElement('div');
info.style.cssText = 'margin: 20px; padding: 20px; background: #e3f2fd; border-radius: 4px;';
info.innerHTML = `
  <h2>Module Federation Demo - Host App</h2>
  <p>📦 Port: 3001</p>
  <p>✅ 本地组件: Header (蓝色)</p>
  <p>🌐 远程组件: Button from Remote App (绿色)</p>
  <p>🔗 远程工具: greet function</p>
`;
document.body.appendChild(info);
