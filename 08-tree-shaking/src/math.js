// 导出多个函数，但只有部分被使用

export function square(x) {
  console.log('square function - this should be removed by tree shaking');
  return x * x;
}

export function cube(x) {
  console.log('cube function - this will be kept');
  return x * x * x;
}

// 未使用的代码
export function unused() {
  console.log('This function is never used and will be removed');
  return 'dead code';
}
