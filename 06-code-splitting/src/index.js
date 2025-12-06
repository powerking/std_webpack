// 方式1：入口点分割（已在 webpack.config.js 配置）

// 方式2：动态导入（Dynamic Imports）
function getComponent() {
  return import('lodash')
    .then(({ default: _ }) => {
      const element = document.createElement('div');
      element.innerHTML = _.join(['Hello', 'webpack'], ' ');
      return element;
    })
    .catch((error) => 'An error occurred while loading the component');
}

// 方式3：使用 async/await
async function getComponentAsync() {
  const { default: _ } = await import(/* webpackChunkName: "lodash" */ 'lodash');
  const element = document.createElement('div');
  element.innerHTML = _.join(['Hello', 'webpack'], ' ');
  return element;
}

// 按钮触发懒加载
const button = document.createElement('button');
button.textContent = 'Click to load component';
button.onclick = async () => {
  const component = await getComponentAsync();
  document.body.appendChild(component);
};

document.body.appendChild(button);

console.log('Main bundle loaded');
