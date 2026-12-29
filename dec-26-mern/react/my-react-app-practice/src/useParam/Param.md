In React Router, useParams() is a hook used to access dynamic parameters from the URL.

For example, if your URL is /users/101, you can use useParams() to get the user ID (101).

1. Install React Router

bash

npm install react-router-dom

2. Define routes using dynamic parameters

App.jsx

jsx

import { BrowserRouter, Routes, Route } from "react-router-dom";
import User from "./User";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/users/:id" element={<User />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

Here, :id is a dynamic URL parameter.

3. Use useParams() to get the parameter

User.jsx

jsx

import { useParams } from "react-router-dom";

function User() {
  const { id } = useParams();

  return (
    <div>
      <h1>User Details</h1>
      <h2>User ID: {id}</h2>
    </div>
  );
}

export default User;

4. Output

If you visit:

URL

http://localhost:5173/users/101

Browser output

User Details

User ID: 101

5. Multiple parameters example

You can also pass multiple dynamic parameters.

jsx

<Route
  path="/users/:id/posts/:postId"
  element={<UserPost />}
/>

UserPost.jsx

jsx

import { useParams } from "react-router-dom";

function UserPost() {
  const { id, postId } = useParams();

  return (
    <div>
      <h2>User ID: {id}</h2>
      <h2>Post ID: {postId}</h2>
    </div>
  );
}

export default UserPost;

URL:

text

/users/101/posts/500

Output:

text

User ID: 101
Post ID: 500

Important points

- useParams() is a React Router hook.
- It returns an object containing URL parameters.
- Dynamic parameters are defined using : in the route.
- Parameter values are always returned as strings.
- You must use it inside a component rendered within a Router.

Remember:

jsx

<Route path="/products/:id" element={<Product />} />

const { id } = useParams();

Here, :id defines the parameter, and useParams() retrieves its value.