In Node.js, you can read files using the built-in `fs` (File System) module in both synchronous and asynchronous ways.

## 1. Synchronous file reading (`readFileSync`)

- Blocks the execution of code until the file is completely read.
- Simple to use.
- Not recommended for performance-critical applications or servers.

Example:

javascript

```javascript
const fs = require('fs');

console.log('Before reading file');

const data = fs.readFileSync('test.txt', 'utf8');

console.log(data);

console.log('After reading file');
```

Output:

text

```text
Before reading file
Content of test.txt
After reading file
```

## 2. Asynchronous file reading (`readFile`)

- Does not block the execution of other code.
- Uses a callback function.
- Recommended for Node.js applications.

Example:

javascript

```javascript
const fs = require('fs');

console.log('Before reading file');

fs.readFile('test.txt', 'utf8', (err, data) => {
    if (err) {
        console.error(err);
        return;
    }

    console.log(data);
});

console.log('After reading file');
```

Possible output:

text

```text
Before reading file
After reading file
Content of test.txt
```

## 3. Asynchronous file reading using Promises (`fs/promises`)

Modern Node.js applications can use `async/await`.

javascript

```javascript
const fs = require('fs/promises');

async function readFile() {
    try {
        console.log('Before reading file');

        const data = await fs.readFile('test.txt', 'utf8');

        console.log(data);

        console.log('After reading file');
    } catch (error) {
        console.error(error);
    }
}

readFile();
```

## 4. Difference between Sync and Async

| Feature | Sync | Async |
| --- | --- | --- |
| Method | `readFileSync()` | `readFile()` |
| Execution | Blocking | Non-blocking |
| Callback | No | Yes |
| Performance | Blocks event loop | Doesn't block event loop |
| Error handling | try-catch | Callback / try-catch with await |
| Recommended | Small scripts | Server applications |

## 5. Bonus: Reading a large file using Streams

If you need to read a very large file, use `createReadStream()` instead of loading the entire file into memory.

javascript

```javascript
const fs = require('fs');

const stream = fs.createReadStream('large.txt', 'utf8');

stream.on('data', (chunk) => {
    console.log(chunk);
});

stream.on('end', () => {
    console.log('File reading completed');
});

stream.on('error', (err) => {
    console.error(err);
});
```

Interview tip: Remember these three methods:

- `fs.readFileSync()` → Synchronous, blocking.
- `fs.readFile()` → Asynchronous, callback-based.
- `fs/promises.readFile()` → Asynchronous, Promise-based (`async/await`).

For Node.js backend development, prefer asynchronous file operations to avoid blocking the event loop.