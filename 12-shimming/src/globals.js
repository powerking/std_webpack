// 模拟老旧的全局变量代码

var file = 'global-file.js';

var helpers = {
  parse: function(str) {
    return 'Parsed: ' + str;
  },
  format: function(obj) {
    return JSON.stringify(obj);
  }
};

// 这个文件没有使用 export，而是直接定义全局变量
// exports-loader 可以将其转换为 ES6 模块
