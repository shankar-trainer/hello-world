You can use useRef in React to validate a form by accessing input values directly without using useState for every input.

Here's a complete example with Name, Email, and Password validation.

React form validation using useRef

jsx
````

import React, { useRef } from "react";

function FormValidation() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = nameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    const password = passwordRef.current.value;

    // Name validation
    if (!name) {
      alert("Name is required");
      nameRef.current.focus();
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      alert("Please enter a valid email");
      emailRef.current.focus();
      return;
    }

    // Password validation
    if (password.length < 8) {
      alert("Password must be at least 8 characters");
      passwordRef.current.focus();
      return;
    }

    alert("Form submitted successfully!");

    console.log({
      name,
      email,
      password
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registration Form</h2>

      <input
        type="text"
        placeholder="Enter your name"
        ref={nameRef}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Enter your email"
        ref={emailRef}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter your password"
        ref={passwordRef}
      />

      <br /><br />

      <button type="submit">Register</button>
    </form>
  );
}

export default FormValidation;
````

How does useRef work?

1. Create references

jsx

const nameRef = useRef(null);

Creates a reference to store the input DOM element.

2. Connect ref to input

jsx
````
<input ref={nameRef} />
````
Now nameRef.current points to that input element.

3. Get the input value

jsx

const name = nameRef.current.value;

Reads the current input value.

4. Focus on invalid input

jsx

nameRef.current.focus();

Automatically focuses the input when validation fails.

Important difference

useRef | useState
|---|---|
Doesn't trigger re-render | Triggers re-render
Accesses DOM directly | Manages React state
Useful for form references | Useful for live validation messages
Uses .current | Uses state variable

Note: useRef is useful for simple form validation, but for production forms you should also display inline error messages and validate data on the server.
