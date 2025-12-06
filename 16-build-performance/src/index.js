import _ from 'lodash';

console.log('Build Performance Demo');

// 模拟大量代码
function heavyComputation() {
  const data = _.range(1000);
  return _.sum(data);
}

const result = heavyComputation();
console.log('Result:', result);

const app = document.createElement('div');
app.innerHTML = `
  <h1>Build Performance Optimization</h1>
  <p>Result: ${result}</p>
  <p>Check console for build times</p>
`;
document.body.appendChild(app);
