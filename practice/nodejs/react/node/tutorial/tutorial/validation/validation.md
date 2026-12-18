Form Validation in React.js using useState

In React, we commonly use useState to manage form values, errors, and validation status.

Let's understand with a practical example.

1. Simple form validation using useState

We will validate:

- Name: Required.
- Email: Required and valid email format.
- Password: Minimum 6 characters.

jsx


import React, { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      alert("Form submitted successfully!");

      console.log(formData);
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
        <p style={{ color: "red" }}>{errors.name}</p>

        <input
          type="text"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />
        <p style={{ color: "red" }}>{errors.email}</p>

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
        />
        <p style={{ color: "red" }}>{errors.password}</p>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;


2. How does it work?

There are three important functions:

1. handleChange()

Updates the input values.

jsx

const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData({
    ...formData,
    [name]: value
  });
};

2. validate()

Checks all input fields and stores errors.

jsx

const validate = () => {
  let newErrors = {};

  if (!formData.name.trim()) {
    newErrors.name = "Name is required";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};

3. handleSubmit()

Submits the form only when validation succeeds.

jsx

const handleSubmit = (e) => {
  e.preventDefault();

  if (validate()) {
    console.log("Form submitted");
  }
};

3. Validation flow

User enters form data

handleSubmit()

validate()

InvalidShow errors

ValidSubmit form

4. Practice question

Try implementing this form yourself.

Practice: Registration Form

Name

Email

Password

 Submit

Interview tip: Understand these three concepts clearly: formData, errors, and validate(). They are fundamental to React form validation.



For form validation in React, React Hook Form (paired with Zod for complex schemas) is the standard industry choice, though you can also build a lightweight custom hook if you want zero dependencies. [1] (/goto?url=CAESVAHEIkXXIsIKhyq7MOBcimTqEbtJYS5gV5vzsp3YP_alY_AkXy7MTsy5a9rHDgK8ydTySeFKRmjhVgdKhStM-h9KZZamglFDxVotw3lUd_ODTfuPFA), [2] (/goto?url=CAESjQEBxCJF1378Ytky5IdWRNbpoF0J7_3Y3g336QijQWeS6b_wGRxa0sC6nmJ2HuJ8FJ5g6Sz9fYbm1IXHhrTGV-4nWSgv0nEM0oteqsY-WYmOmxS0yKuwUPkYEEaEPjjRFzg0_ol7SrNwPxqVZ5-MvDerMWitN4NOcJFg8skskowTop2ypeAjJJOn0vtJqAw)
Here is how to implement both approaches.

1. The Standard Approach: React Hook Form

React Hook Form minimizes unnecessary re-renders and handles validation rules directly inside its useForm hook. [1] (/goto?url=CAESVAHEIkXXIsIKhyq7MOBcimTqEbtJYS5gV5vzsp3YP_alY_AkXy7MTsy5a9rHDgK8ydTySeFKRmjhVgdKhStM-h9KZZamglFDxVotw3lUd_ODTfuPFA)
Installation:
bash
npm install react-hook-form
Use code with caution.
Basic Example (Built-in Validation):
jsx
import { useForm } from 'react-hook-form';

export default function SignupForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: 'onBlur' }); // Validates when leaving a field

  const onSubmit = (data) => console.log('Valid data:', data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <input
          placeholder="Email"
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: 'Enter a valid email address',
            },
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}
      </div>

      <div>
        <input
          type="password"
          placeholder="Password"
          {...register('password', {
            required: 'Password is required',
            minLength: {
              value: 8,
              message: 'Must be at least 8 characters',
            },
          })}
        />
        {errors.password && <p>{errors.password.message}</p>}
      </div>

      <button type="submit">Sign Up</button>
    </form>
  );
}
Use code with caution.
• Schema Validation. For larger forms or TypeScript projects, pair useForm with Zod and @hookform/resolvers to keep validation rules separate from your JSX. [1] (/goto?url=CAESaQHEIkXXDxQ_nNT_36AkG3RrxCiRpPaK16qXBavHyJpZeNk4IrNydtEzg7jJQ_F6RtMURjEXNA42mqOzEI83yVGR1mWYEZt7m1zM3M-46QifJHtWyVLdvlf7cU-DvituTylA3-wTO2N5pg), [2] (/goto?url=CAESjQEBxCJF1378Ytky5IdWRNbpoF0J7_3Y3g336QijQWeS6b_wGRxa0sC6nmJ2HuJ8FJ5g6Sz9fYbm1IXHhrTGV-4nWSgv0nEM0oteqsY-WYmOmxS0yKuwUPkYEEaEPjjRFzg0_ol7SrNwPxqVZ5-MvDerMWitN4NOcJFg8skskowTop2ypeAjJJOn0vtJqAw)

2. Zero-Dependency Custom Validation Hook

If you are building a simple form and want to avoid external packages, you can create your own useFormValidation hook.
Custom Hook (useFormValidation.js):
javascript
import { useState } from 'react';

export function useFormValidation(initialValues, validateFn) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (onSuccess) => (e) => {
    e.preventDefault();
    const validationErrors = validateFn(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      onSuccess(values);
    }
  };

  return { values, errors, handleChange, handleSubmit };
}
Use code with caution.
Usage in a Component:
jsx
import { useFormValidation } from './useFormValidation';

const validate = (values) => {
  const errors = {};
  if (!values.email) errors.email = 'Email is required';
  if (values.password.length < 6) errors.password = 'Min 6 characters';
  return errors;
};

export default function SimpleForm() {
  const { values, errors, handleChange, handleSubmit } = useFormValidation(
    { email: '', password: '' },
    validate
  );

  const submitForm = (data) => console.log('Submitted:', data);

  return (
    <form onSubmit={handleSubmit(submitForm)}>
      <input name="email" value={values.email} onChange={handleChange} />
      {errors.email && <span>{errors.email}</span>}

      <input
        name="password"
        type="password"
        value={values.password}
        onChange={handleChange}
      />
      {errors.password && <span>{errors.password}</span>}

      <button type="submit">Submit</button>
    </form>
  );
}
Use code with caution.
If you'd like a more tailored code example, let me know:
• Whether you are using TypeScript or JavaScript
• If you want to integrate a schema library like Zod or Yup
• Any specific UI component library you're using (e.g., Material UI, shadcn/ui, Ant Design)






Here’s a simple React form validation example using state and basic checks:

```jsx
import { useState } from "react";

export default function SignupForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {};

    if (!email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      alert("Form submitted!");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        aria-invalid={Boolean(errors.email)}
        aria-describedby={errors.email ? "email-error" : undefined}
      />
      {errors.email && <p id="email-error">{errors.email}</p>}

      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        aria-invalid={Boolean(errors.password)}
        aria-describedby={errors.password ? "password-error" : undefined}
      />
      {errors.password && <p id="password-error">{errors.password}</p>}

      <button type="submit">Sign up</button>
    </form>
  );
}
```

Validation runs on submit; `noValidate` disables the browser’s built-in validation so these custom messages are shown.




React form validation with hook