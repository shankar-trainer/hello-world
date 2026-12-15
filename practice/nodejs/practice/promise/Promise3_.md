<script>
        let promise = new Promise((resolve, reject) => {
            if (true) {
                setTimeout(() => {
                    resolve("task completed")
                }, 3000);
            }
            else {
                setTimeout(() => {
                    reject("task failed")
                }, 4000);
            }
        })
        console.log('promise will apear after 3 seconds  if success , 4 seconds if failed')
        console.log(promise)
    </script>



Your code is actually working correctly. The confusion is about what `console.log(promise)` prints.

**What's happening**

`new Promise(...)` runs the executor function immediately, and the `setTimeout` just schedules the `resolve` call for 3 seconds later. Your script doesn't wait for it. The next line, `console.log(promise)`, runs right away, so you see the promise in its **pending** state:

```
Promise {<pending>}
```

Also, `if (true)` is always true, so the `else` branch (the 4-second reject) never runs at all.

**How to see the result after 3 seconds**

Use `.then()` and `.catch()`, or `async/await`:

```html
<script>
    let promise = new Promise((resolve, reject) => {
        let success = true;

        if (success) {
            setTimeout(() => resolve("task completed"), 3000);
        } else {
            setTimeout(() => reject("task failed"), 4000);
        }
    });

    console.log("promise will appear after 3 seconds if success, 4 seconds if failed");

    promise
        .then((result) => console.log(result))   // runs after 3 seconds
        .catch((error) => console.log(error));   // runs after 4 seconds if rejected
</script>
```

Or with `async/await`:

```js
async function run() {
    try {
        const result = await promise;   // waits here for 3 seconds
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}
run();
```

**Key idea:** a promise doesn't pause your code. It gives you an object representing a future result, and you attach handlers (`.then`/`await`) to react when it settles.

**Bonus:** if you expand the logged `Promise` in the browser console after 3 seconds, it will show `fulfilled` with the value `"task completed"`, because the console displays the object's current state when you expand it, not the state at the moment it was logged. Don't rely on that, though; use `.then` or `await`.