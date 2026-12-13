# Fetch API in JavaScript

The Fetch API in JavaScript is used to send HTTP requests and get data from a server or API.

For example, when you open a website and it displays user information from a database, JavaScript can use `fetch()` to get that information.

## 1. Basic syntax

javascript

```javascript
fetch(url)
  .then(response => response.json())
  .then(data => {
    console.log(data);
  })
  .catch(error => {
    console.log("Error:", error);
  });
```

## 2. GET request example

A GET request is used to retrieve data from an API.

javascript

```javascript
fetch("https://jsonplaceholder.typicode.com/users")
  .then(response => response.json())
  .then(data => {
    console.log(data);
  })
  .catch(error => {
    console.log("Something went wrong:", error);
  });
```

Output: An array of users containing information such as:

json

```json
[
  {
    "id": 1,
    "name": "Leanne Graham",
    "username": "Bret",
    "email": "Sincere@april.biz"
  }
]
```

## 3. Fetch using async/await

This is a modern and commonly used approach.

javascript

```javascript
async function getUsers() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.log("Error:", error);
  }
}

getUsers();
```

## 4. POST request example

A POST request is used to send data to a server.

javascript

```javascript
async function addUser() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: "Rahul",
        email: "rahul@gmail.com"
      })
    }
  );

  const data = await response.json();

  console.log(data);
}

addUser();
```

## 5. Types of HTTP requests

| Method | Use |
| --- | --- |
| GET | Retrieve data |
| POST | Create new data |
| PUT | Update existing data |
| PATCH | Partially update data |
| DELETE | Delete data |

## 6. Practical example: Display API data on a webpage

HTMLWrap linesCopy code

```html
<!DOCTYPE html>
<html>
<head>
  <title>Fetch Example</title>
</head>
<body>

  <h2>User List</h2>
  <button onclick="getUsers()">Load Users</button>

  <ul id="userList"></ul>

  <script>
    async function getUsers() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      const users = await response.json();

      const list = document.getElementById("userList");

      list.innerHTML = "";

      users.forEach(user => {
        const li = document.createElement("li");
        li.textContent = user.name;
        list.appendChild(li);
      });
    }
  </script>

</body>
</html>
```

Expected resultWhen you click Load Users, the webpage displays the names of users fetched from the API.

## 7. Important points to remember

- `fetch()` sends a request to an API.
- `response.json()` converts the response into JavaScript data.
- `await` waits for the request to complete.
- `try...catch` handles errors.
- Always check `response.ok` to handle HTTP errors such as 404 and 500.

## Interview question

Q: What is the difference between Fetch and Axios?

| Fetch | Axios |
| --- | --- |
| Built into modern browsers | External library |
| Requires `.json()` for JSON responses | Automatically parses JSON |
| Does not reject on HTTP 404/500 | Rejects on HTTP error status by default |
| Supports promises | Supports promises |

Learning recommendation: First understand GET and POST requests using `async/await`, then practice displaying API data in HTML.



==================

To handle errors properly with JavaScript's fetch() API, pair an async/await try...catch block with an explicit response.ok check.
javascript
async function fetchData(url) {
  try {
    const response = await fetch(url);

    // 1. Check for HTTP errors (404, 500, etc.)
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // 2. Parse the JSON response
    const data = await response.json();
    return data;

  } catch (error) {
    // 3. Handle both network failures and thrown HTTP errors
    console.error("Fetch failed:", error.message);
    throw error; // Optional: rethrow if the caller needs to handle it
  }
}
Use code with caution.

Why response.ok is Required

By default, fetch() only rejects its promise on network-level failures (such as offline connections, DNS errors, or CORS blocks).
• HTTP status errors (400–599): A 404 Not Found or 500 Internal Server Error still counts as a completed server response, so fetch() resolves normally without jumping to catch.
• response.ok: This boolean property is true only for status codes in the 200–299 range. Manually throwing an error when !response.ok forces execution into your catch block.
• JSON parsing errors: Placing await response.json() inside the try block also catches invalid or empty response bodies.

POST Request with Error Body Parsing

When sending data or working with APIs that return detailed error messages in JSON, you can parse the error payload before throwing:
javascript
async function postData(url, payload) {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `Request failed with status ${response.status}`);
    }

    return data;

  } catch (error) {
    console.error("Error submitting data:", error.message);
  }
}
Use code with caution.
If you'd like to tailor this snippet, let me know:
• Your framework or environment (React, TypeScript, Node.js, vanilla JS)
• Specific features needed (such as request timeouts, authentication headers, or retry logic)
I can adjust the pattern to fit your setup.



============================================
Use try / catch when calling fetch() with async / await so network failures and manual HTTP error throws do not crash your function. When using fetch() without try / catch, you must attach a .catch() method to the Promise chain, or your app will produce an unhandled promise rejection. [1] 


1. Fetch With try / catch (async / await)

This is the standard modern approach for readable, synchronous-looking code. Note that fetch() only rejects on network failures (like offline mode or DNS errors)—it does not throw an error for HTTP 404 or 500 statuses unless you explicitly check response.ok. [1] 

javascript
async function getUserData(url) {
  try {
    const response = await fetch(url);

    // Manually throw an error for bad HTTP statuses (404, 500, etc.)
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
  } catch (error) {
    // Catches network failures, manual throws, and JSON parsing errors
    console.error("Fetch failed:", error.message);
  }
}
Use code with caution.

2. Fetch Without try / catch (Promise Chaining)

If you do not use async / await, try / catch will not catch asynchronous errors because the try block finishes executing before the fetch Promise resolves. Instead, handle errors with .catch() at the end of the chain. [1] 

javascript
function getUserData(url) {
  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      console.log(data);
    })
    .catch((error) => {
      // Catches any error thrown in fetch() or the .then() blocks
      console.error("Fetch failed:", error.message);
    });
}
Use code with caution.

3. Async / Await Without try / catch

You can also skip try / catch inside an async function by attaching .catch() directly to the awaited fetch() call, or by letting the caller handle the rejected Promise.
javascript
async function getUserData(url) {
  // Catches network error inline and returns null instead of crashing
  const response = await fetch(url).catch((err) => {
    console.error("Network error:", err);
    return null;
  });

  if (!response || !response.ok) return;

  const data = await response.json();
  console.log(data);
}
Use code with caution.

Key Differences

| Feature | With try / catch | Without try / catch (`.catch()`) |
| --- | --- | --- |
| Syntax Style | `async / await` | `.then() / .catch()` Promise chains |
| Catches Network Errors | ✅ Yes (when `await` is used) | ✅ Yes |
| Catches HTTP 404 / 500 | ❌ No (unless you throw manually) | ❌ No (unless you throw manually) |
| Catches Sync Code Errors | ✅ Yes (any bug inside the `try` block) | ❌ No (only errors inside the Promise chain) |
| Best Use Case | Sequential requests & complex logic | Quick one-off requests or functional pipelines |

If you share:
• Your framework or environment (React, Node.js, vanilla JS, TypeScript)
• Whether you need timeouts, retries, or POST request handling
I can provide a tailored helper function for your setup.
