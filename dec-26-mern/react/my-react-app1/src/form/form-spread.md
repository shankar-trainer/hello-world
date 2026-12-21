Here’s a simple React form using useState to manage form inputs.

React Form Using useState

jsx

import React, { useState } from "react";

function MyForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Form submitted successfully!");
  };

  return (
    <div>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default MyForm;


How does it work?

1. useState: Stores all form input values.
2. handleChange: Updates the state whenever the user types.
3. ...formData: Keeps the previous input values.
4. e.target.name: Identifies which input field changed.
5. e.target.value: Gets the latest input value.
6. handleSubmit: Prevents page reload and submits the form data.

Example

If the user enters:

js

{
  name: "Rahul",
  email: "rahul@gmail.com",
  password: "123456"
}

The console.log(formData) displays the entered data.

Important: This is called a controlled form because React state controls the input values.




==============================================================
You can add simple validation using React state to check each field before submitting the form.

Updated code with simple validation

jsx


import React, { useState } from "react";

function MyForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    // Clear error when user starts correcting the field
    setErrors({
      ...errors,
      [e.target.name]: ""
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    // Submit only if there are no errors
    if (Object.keys(newErrors).length === 0) {
      console.log(formData);
      alert("Form submitted successfully!");

      setFormData({
        name: "",
        email: "",
        password: ""
      });
    }
  };

  return (
    <div>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />

        {errors.name && (
          <p style={{ color: "red" }}>{errors.name}</p>
        )}

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />

        {errors.email && (
          <p style={{ color: "red" }}>{errors.email}</p>
        )}

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
        />

        {errors.password && (
          <p style={{ color: "red" }}>{errors.password}</p>
        )}

        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default MyForm;


Validation rules

Field | Validation
Name | Cannot be empty
Email | Required and must have a valid email format
Password | Required and minimum 6 characters

How it works

1. errors stores validation error messages.
2. handleSubmit() checks all three fields.
3. If a field is invalid, its error message appears below the input.
4. Object.keys(newErrors).length === 0 checks whether there are any errors.
5. If there are no errors, the form submits successfully.
6. When the user corrects a field, its error message disappears.

Note: This is simple client-side validation. For a real registration system, also validate on the server and never log or expose raw passwords.


========================================================
In JavaScript, an Object is a collection of key-value pairs. Each key is used to access its corresponding value.

1. Creating an object

javascript

const person = {
    name: "Rahul",
    age: 25,
    city: "Delhi"
};

- name, age, city → Keys
- "Rahul", 25, "Delhi" → Values

2. Accessing object keys and values

javascript

const person = {
    name: "Rahul",
    age: 25,
    city: "Delhi"
};

// Access values
console.log(person.name);
console.log(person["age"]);

Output:

javascript

Rahul
25

3. Object.keys()

Object.keys() returns an array containing all the object's keys.

javascript

const person = {
    name: "Rahul",
    age: 25,
    city: "Delhi"
};

const keys = Object.keys(person);

console.log(keys);

Output:

javascript

["name", "age", "city"]

4. Object.values()

Returns all values of an object.

javascript

console.log(Object.values(person));

Output:

javascript

["Rahul", 25, "Delhi"]

5. Object.entries()

Returns all key-value pairs as nested arrays.

javascript

console.log(Object.entries(person));

Output:

javascript

[
    ["name", "Rahul"],
    ["age", 25],
    ["city", "Delhi"]
]

6. Loop through object keys

Using for...in:

javascript

for (let key in person) {
    console.log(key);
}

Output:

javascript

name
age
city

To get both keys and values:

javascript

for (let key in person) {
    console.log(key, person[key]);
}

7. Adding, updating and deleting properties

javascript

const person = {
    name: "Rahul",
    age: 25
};

// Add
person.city = "Delhi";

// Update
person.age = 26;

// Delete
delete person.name;

console.log(person);

Quick revision

Method | Purpose
Object.keys(obj) | Get all keys
Object.values(obj) | Get all values
Object.entries(obj) | Get key-value pairs
Object.hasOwn(obj, key) | Check if own key exists
Object.assign() | Copy/merge objects
Object.freeze() | Prevent modifications

Practice question

What will be the output?

javascript

const student = {
    name: "Amit",
    age: 22,
    course: "JavaScript"
};

console.log(Object.keys(student).length);
console.log(Object.keys(student)[1]);
console.log(Object.values(student)[0]);

Try answering these three questions!