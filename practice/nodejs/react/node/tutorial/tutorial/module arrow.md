You can export JavaScript arrow functions using either ES Modules (export) for modern JavaScript or CommonJS (module.exports) for standard Node.js environments.

1. ES Modules (Modern JS / React / Vite / Node with "type": "module")


Named Export (Multiple exports per file)

math.js
javascript
export const add = (a, b) => a + b;

export const subtract = (a, b) => {
  return a - b;
};
Use code with caution.
app.js (Importing)
javascript
import { add, subtract } from './math.js';

console.log(add(5, 3)); // 8
Use code with caution.

Default Export (One main export per file)

You cannot use export default const directly; assign the function to a variable first, or export it anonymously.
greet.js
javascript
const greet = (name) => `Hello, ${name}!`;

export default greet;
Use code with caution.
app.js (Importing)
javascript
import greet from './greet.js';

console.log(greet('Alex')); // Hello, Alex!
Use code with caution.

2. CommonJS (Classic Node.js)


Named Export

math.js
javascript
exports.add = (a, b) => a + b;
exports.subtract = (a, b) => a - b;

// Or as an object:
// module.exports = { add, subtract };
Use code with caution.
app.js (Importing)
javascript
const { add, subtract } = require('./math');

console.log(add(5, 3)); // 8
Use code with caution.

Single/Default Export

greet.js
javascript
module.exports = (name) => `Hello, ${name}!`;
Use code with caution.
app.js (Importing)
javascript
const greet = require('./greet');

console.log(greet('Alex')); // Hello, Alex!
Use code with caution.
If you're running into a specific syntax error, let me know:
• Your environment (Browser, Node.js, React, etc.)
• Your code snippet or the exact error message
I can help you troubleshoot the setup.
