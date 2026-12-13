
javascript module export import example
In modern JavaScript (ES6+), you share code between files using named exports (for multiple items) and default exports (for a single main item).
MDN Web Docs +1
1. Named Exports & Imports
Use named exports when you want to export multiple functions, variables, or classes from a single file. You must wrap them in curly braces {} when importing.
math.js (Exporting)
javascript

export const PI = 3.14159;

export function add(a, b) {
  return a + b;
}

Use code with caution.
main.js (Importing)
javascript

import { PI, add } from './math.js';

console.log(PI);         // 3.14159
console.log(add(2, 3));  // 5

Use code with caution.
2. Default Exports & Imports
A module can only have one default export. When importing it, you do not use curly braces, and you can name the import whatever you like.
greet.js (Exporting)
javascript

export default function sayHello(name) {
  return `Hello, ${name}!`;
}

Use code with caution.
main.js (Importing)
javascript

import greetUser from './greet.js'; // Renamed freely on import

console.log(greetUser('Alex')); // "Hello, Alex!"

Use code with caution.
3. Common Variations

    Combining Default and Named Imports: Import the default export first, followed by named exports in braces.
    GeeksforGeeks
    javascript

    import greetUser, { PI, add } from './utils.js';

    Use code with caution.
    Renaming (Aliasing): Use as to avoid naming collisions.
    javascript

    import { add as sum } from './math.js';

    Use code with caution.
    Importing Everything: Bundle all exports from a file into a single namespace object.
    Mimo +1
    javascript

    import * as MathUtils from './math.js';
    console.log(MathUtils.add(4, 5)); // 9

    Use code with caution.

Setup Requirement
To run ES modules without a bundler, you must tell your environment to treat files as modules:
Total TypeScript +1

    In Browsers (HTML): Add type="module" to your script tag.
    html

    <script type="module" src="main.js"></script>

    Use code with caution.
    In Node.js: Add "type": "module" to your package.json, or save your files with the .mjs extension.

For more advanced patterns like re-exporting and dynamic imports, check out the MDN JavaScript Modules Guide
.
MDN Web Docs
Are you running this in Node.js, a browser, or a specific framework (like React or TypeScript)? Let me know your setup so I can help with configuration or troubleshooting.


javaScript Modules
Share
Link Copied
What are Modules?

Modules are code blocks that can export and/or import functions and values.
// Export an "add" function
export function add(a, b) {
  return a + b;
}
// Import an "add" function
import { add } from './math.js';
let result = add(2, 3);

Modules let you break up code into separate files.

Modules are a fundamental feature in modern JavaScript.
Module Files

A JavaScript module is usually a file, but it can also be an HTML script.

A module file is a .js file using import / export.

A module script is an HTML script using import / export.
How to Use Modules

Modules use export and import to interchange functionalities between modules.

An HTML script using type="module" is treated as a module:
Module File "math.js"
// Export an "add" function
export function add(a, b) {
  return a + b;
}
Module Script:
<script type="module">

// Import the add function
import { add } from './math.js';

let result = add(2, 3);

</script>

REMOVE ADS

Module files must be stored on a server.

Modules only work with the HTTP(s) protocol.

A web-page opened via the file:// protocol cannot use import / export.
Module File "person.js"
// Export name and age
export const name = "Jesse";
export const age = 40;
Module Script
<script type="module">

// Import name and age
import { name, age } from "./person.js";

</script>

Modules Can Export

    Variables
    Functions
    Objects
    Classes

Module File "message.js"
const message = () => {
  const name = "Jesse";
  const age = 40;
  return name + ' is ' + age + ' years old.';
};

export default message;
Module Script:
<script type="module">
import message from "./message.js";
</script>

Modules operate in strict mode by default.
Why Modules?

    Modules help organizing code.

    Modules let you break down large codebases into small self-contained files, each focused on a specific task. Modules are essential for large and complex applications.

    Modules prevent naming conflicts.

    Before modules, developers had only the global scope, which can lead to "namespace pollution" where unrelated code can accidentally overwrite other global variables. Modules has a private scope. Variables and functions are not exposed globally, unless explicitly exported.

    Modules have better readability

    Modules improves code organization, making it easier to navigate, understand, and manage, especially in larger projects or team environments.

    Modules are easily reused across different parts of an application and in entirely new projects.

    Modules promote reusability by enabling the export of functions, variables, or objects from one file and their import into other files or projects. This eliminates redundant code and fosters a more efficient development process.

    A module can be easily reused across different parts of a project or in entirely new projects. This promotes the "Don't Repeat Yourself" (DRY) principle, reducing code duplication and saving time.

    Modules are easier to maintain and debug.

    By dividing code into distinct modules, modifications or bug fixes in one part of the application can be isolated to a specific module, minimizing the impact on other parts of the system. this makes the codebase easier to maintain and scale as the project grows.

    Modules allow multiple developers to work on different parts of the codebase simultaneously with less risk of conflicts. Clear module boundaries enhance communication and make it easier to add new features with minimal impact on existing code.

    Modules have better encapsulation and isolation

    Variables and functions defined within a module are private by default, only becoming accessible to other modules when explicitly exported. This enhances code isolation, reduces the risk of unintended side effects, and makes code easier to reason about.

    Modules have better dependency management.

    Modules use explicit import and export statements to manage dependencies. This makes it easier to understand the relationships between different parts of the application and to manage external libraries or components.

    Modules are much more reliable than the older, manual process of ensuring scripts were loaded in the correct order.

Exercise?

What attribute and value are required on the <script> tag when importing a module?

<script type='module'>
<script module='name of module'>
<script link='module'>



====================


module with arrow function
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



In JavaScript, you can use setTimeout() to call a function after a specified delay.

javascript

function callBack() {
    console.log("Callback executed!");
}

setTimeout(callBack, 3000); // Executes after 3 seconds

Using an anonymous callback:

javascript

setTimeout(() => {
    console.log("Hello!");
}, 2000);

Using setTimeout() with an API call:

javascript

setTimeout(async () => {
    const response = await fetch("/api/data");
    const data = await response.json();
    console.log(data);
}, 3000);

setTimeout(callback, delay) — delay is in milliseconds.

- 1000 = 1 second
- 2000 = 2 seconds
- 5000 = 5 seconds