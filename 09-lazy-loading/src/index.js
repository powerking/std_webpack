console.log('Main bundle loaded');

const button = document.createElement('button');
button.textContent = 'Click me to load print module';

button.onclick = (e) => {
  // 懒加载 print 模块
  import(/* webpackChunkName: "print" */ './print')
    .then((module) => {
      const print = module.default;
      print();
    })
    .catch((err) => {
      console.error('Failed to load print module', err);
    });
};

document.body.appendChild(button);

// 创建第二个按钮演示多个懒加载模块
const mathButton = document.createElement('button');
mathButton.textContent = 'Load Math Module';
mathButton.style.marginLeft = '10px';

mathButton.onclick = async () => {
  try {
    const { square, cube } = await import(/* webpackChunkName: "math" */ './math');
    console.log('5 squared:', square(5));
    console.log('5 cubed:', cube(5));
    alert(`5 squared = ${square(5)}, 5 cubed = ${cube(5)}`);
  } catch (err) {
    console.error('Failed to load math module', err);
  }
};

document.body.appendChild(mathButton);

// Prefetch 示例
const prefetchButton = document.createElement('button');
prefetchButton.textContent = 'Prefetch Heavy Module';
prefetchButton.style.marginLeft = '10px';

prefetchButton.onclick = async () => {
  const module = await import(
    /* webpackChunkName: "heavy" */
    /* webpackPrefetch: true */
    './heavy'
  );
  module.default();
};

document.body.appendChild(prefetchButton);
