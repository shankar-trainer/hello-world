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