// Web Worker - 运行在独立线程中

console.log('Worker thread started');

// 监听主线程消息
self.addEventListener('message', (e) => {
  const { command, iterations } = e.data;

  if (command === 'start') {
    performHeavyComputation(iterations);
  }
});

function performHeavyComputation(iterations) {
  const startTime = Date.now();
  let result = 0;

  for (let i = 0; i < iterations; i++) {
    // 模拟重计算
    result += Math.sqrt(i) * Math.sin(i);

    // 每 10万次迭代报告进度
    if (i % 100000 === 0) {
      self.postMessage({
        type: 'progress',
        data: {
          percent: Math.round((i / iterations) * 100),
          count: i,
        },
      });
    }
  }

  const endTime = Date.now();

  // 发送完成消息
  self.postMessage({
    type: 'complete',
    data: {
      result: result.toFixed(2),
      time: endTime - startTime,
      iterations: iterations,
    },
  });
}

// 错误处理
self.addEventListener('error', (e) => {
  console.error('Worker error:', e);
});
