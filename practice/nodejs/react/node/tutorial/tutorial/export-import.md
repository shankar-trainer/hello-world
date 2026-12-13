In JavaScript, `export` and `import` are used to share code (variables, functions, classes, etc.) between different files. This system is called ES Modules (ESM).

## 1. Export in JavaScript

There are two main types of exports.

### A. Named Export

You can export multiple variables or functions from one file.

math.js

javascript

```javascript
export const add = (a, b) => {
  return a + b;
};

export const subtract = (a, b) => {
  return a - b;
};

export function multiply(a, b) {
  return a * b;
}
```

app.js

javascript

```javascript
import { add, subtract, multiply } from "./math.js";

console.log(add(10, 5));       // 15
console.log(subtract(10, 5));  // 5
console.log(multiply(10, 5));  // 50
```

### B. Default Export

You can have only one default export per module.

user.js

javascript

```javascript
const user = {
  name: "Rahul",
  age: 22
};

export default user;
```

app.js

javascript

```javascript
import user from "./user.js";

console.log(user.name);
console.log(user.age);
```

## 2. Named Export vs Default Export

| Named Export | Default Export |
| --- | --- |
| Multiple exports allowed | One per file |
| Uses `{}` while importing | No `{}` needed |
| Import name usually matches | Import name can be anything |
| `export const name = "A"` | `export default name` |

## 3. Rename While Importing

You can rename named exports using `as`.

javascript

```javascript
// math.js
export const add = (a, b) => a + b;
```

javascript

```javascript
// app.js
import { add as sum } from "./math.js";

console.log(sum(5, 5)); // 10
```

## 4. Import Everything

Use `* as` to import all named exports.

javascript

```javascript
import * as MathUtils from "./math.js";

console.log(MathUtils.add(5, 3));
console.log(MathUtils.subtract(5, 3));
```

## 5. Re-export from Another File

You can export something that was imported from another module.

javascript

```javascript
// index.js
export { add, subtract } from "./math.js";
```

Now you can import directly:

javascript

```javascript
import { add } from "./index.js";
```

## 6. Important: CommonJS vs ES Modules

JavaScript also has an older module system called CommonJS, commonly used in Node.js.

| ES Modules | CommonJS |
| --- | --- |
| `export` | `module.exports` |
| `import` | `require()` |
| `export default` | `module.exports =` |

Example:

javascript

```javascript
// CommonJS
const express = require("express");

module.exports = express;
```

javascript

```javascript
// ES Modules
import express from "express";

export default express;
```

## 7. How to use in HTML

To use ES Modules in a browser:

HTMLWrap linesCopy code

```html
<script type="module" src="app.js"></script>
```

Remember:

- `export` → Send code from a file.
- `import` → Receive code from another file.
- Named export → Import using `{}`.
- Default export → Import without `{}`.

My recommendation: Learn named exports and default exports first. They are essential when working with React, Node.js, and modern JavaScript projects.