# **React JS – Dynamic Forms**

A **dynamic form in React** is a form where input fields can be added, removed, or displayed conditionally based on user actions.

## **1. Basic Dynamic Form Example**

```javascript
import { useState } from "react";

function DynamicForm() {
  const [skills, setSkills] = useState([""]);

  const addSkill = () => {
    setSkills([...skills, ""]);
  };

  const removeSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const handleChange = (index, value) => {
    const updatedSkills = [...skills];
    updatedSkills[index] = value;
    setSkills(updatedSkills);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(skills);
  };

  return (
    <div>
      <h2>Dynamic Skills Form</h2>

      <form onSubmit={handleSubmit}>
        {skills.map((skill, index) => (
          <div key={index}>
            <input
              type="text"
              placeholder="Enter skill"
              value={skill}
              onChange={(e) =>
                handleChange(index, e.target.value)
              }
            />

            <button
              type="button"
              onClick={() => removeSkill(index)}
            >
              Remove
            </button>
          </div>
        ))}

        <button type="button" onClick={addSkill}>
          Add Skill
        </button>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default DynamicForm;
```

## **2. How it works**

| Function         | Purpose                 |
| ---------------- | ----------------------- |
| `useState()`     | Stores input values     |
| `addSkill()`     | Adds a new input        |
| `removeSkill()`  | Removes an input        |
| `handleChange()` | Updates input value     |
| `map()`          | Displays dynamic inputs |
| `handleSubmit()` | Submits form data       |

## **3. Example output**

**Dynamic Skills Form**

Remove

Remove

\+ Add SkillCopy Data

Try adding, editing, or removing skills.

## **4. Expected submitted data**

```javascript
[
  "React",
  "JavaScript",
  "Node.js"
]
```

**Important:** For production applications, use unique IDs for dynamic input rows instead of array indexes as React keys.

I can also explain a complete **React Dynamic Form CRUD example with JSON Server**, including Add, Edit, Delete and validation.