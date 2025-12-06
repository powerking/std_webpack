console.log('=== Environment Variables Demo ===');

// 使用 DefinePlugin 定义的变量
console.log('NODE_ENV:', process.env.NODE_ENV);
console.log('API_URL:', process.env.API_URL);
console.log('VERSION:', process.env.VERSION);
console.log('PRODUCTION:', PRODUCTION);
console.log('DEBUG_MODE:', DEBUG_MODE);

// 使用 dotenv-webpack 从 .env 文件加载的变量
console.log('DATABASE_URL:', process.env.DATABASE_URL);
console.log('SECRET_KEY:', process.env.SECRET_KEY);

// 根据环境执行不同逻辑
if (PRODUCTION) {
  console.log('Running in PRODUCTION mode');
  // 生产环境逻辑
} else {
  console.log('Running in DEVELOPMENT mode');
  // 开发环境逻辑
}

// API 调用示例
async function fetchData() {
  try {
    const response = await fetch(process.env.API_URL + '/data');
    const data = await response.json();
    console.log('Data:', data);
  } catch (err) {
    if (DEBUG_MODE) {
      console.error('API Error:', err);
    }
  }
}

// 功能开关（Feature Flags）
if (process.env.ENABLE_FEATURE_X === 'true') {
  console.log('Feature X is enabled');
}

// 显示在页面上
const pre = document.createElement('pre');
pre.textContent = JSON.stringify({
  NODE_ENV: process.env.NODE_ENV,
  API_URL: process.env.API_URL,
  VERSION: process.env.VERSION,
  PRODUCTION,
  DEBUG_MODE,
}, null, 2);
document.body.appendChild(pre);
