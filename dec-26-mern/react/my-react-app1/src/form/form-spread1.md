In React, you can use useState to manage form values, validate inputs, and use the spread operator (...) to update individual fields without losing the other form values.

1. useState + spread operator + form validation

jsx

import { useState } from "react";

function MyForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Validate form
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.includes("@")) {
      newErrors.email = "Enter a valid email";
    }

    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      console.log("Form submitted:", formData);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
      />
      <p>{errors.name}</p>

      <input
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />
      <p>{errors.email}</p>

      <input
        name="password"
        type="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
      />
      <p>{errors.password}</p>

      <button type="submit">Submit</button>
    </form>
  );
}

export default MyForm;

2. Understand the spread operator

Suppose your state is:

jsx

const [formData, setFormData] = useState({
  name: "Rahul",
  email: "rahul@gmail.com",
  age: 25
});

You want to update only the name.

jsx

setFormData({
  ...formData,
  name: "Amit"
});

Result:

js

{
  name: "Amit",
  email: "rahul@gmail.com",
  age: 25
}

Why use ...formData?

Without spread, the other properties would be removed.

3. Better approach: Functional state update

Recommended when updating state based on its previous value:

jsx

const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value
  }));
};

4. Important concepts

Code | Meaning
useState({}) | Creates form state
...prev | Copies previous state
[name] | Dynamically updates a property
value={formData.name} | Controlled input
onChange | Handles input changes
setErrors() | Stores validation errors
Object.keys(errors).length | Checks whether errors exist

Remember: ...prev preserves existing fields, while [name]: value updates only the field being edited.

I can also show you how to build a complete React registration form with real-time validation, error messages, and API submission.