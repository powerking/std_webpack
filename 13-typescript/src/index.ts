// TypeScript 示例

// 1. 类型定义
interface User {
  name: string;
  age: number;
  email?: string;
}

// 2. 泛型函数
function greet<T extends User>(user: T): string {
  return `Hello, ${user.name}! You are ${user.age} years old.`;
}

// 3. 类
class Calculator {
  constructor(private value: number = 0) {}

  add(num: number): this {
    this.value += num;
    return this;
  }

  subtract(num: number): this {
    this.value -= num;
    return this;
  }

  getValue(): number {
    return this.value;
  }
}

// 4. 枚举
enum Color {
  Red = 'RED',
  Green = 'GREEN',
  Blue = 'BLUE',
}

// 5. 类型保护
function isUser(obj: any): obj is User {
  return typeof obj.name === 'string' && typeof obj.age === 'number';
}

// 6. 装饰器（实验性功能）
function log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value;
  descriptor.value = function (...args: any[]) {
    console.log(`Calling ${propertyKey} with:`, args);
    return originalMethod.apply(this, args);
  };
  return descriptor;
}

class Logger {
  @log
  logMessage(message: string): void {
    console.log('Message:', message);
  }
}

// 使用示例
const user: User = {
  name: 'John',
  age: 30,
};

console.log(greet(user));

const calc = new Calculator(10);
const result = calc.add(5).subtract(3).getValue();
console.log('Calculator result:', result);

console.log('Favorite color:', Color.Blue);

if (isUser(user)) {
  console.log('Valid user:', user);
}

// 导入其他 TS 模块
import { multiply, divide } from './math';

console.log('10 * 5 =', multiply(10, 5));
console.log('10 / 2 =', divide(10, 2));

// 显示在页面
const app = document.createElement('div');
app.innerHTML = `
  <h1>TypeScript + Webpack</h1>
  <p>${greet(user)}</p>
  <p>Calculator: ${result}</p>
  <p>10 * 5 = ${multiply(10, 5)}</p>
`;
document.body.appendChild(app);
