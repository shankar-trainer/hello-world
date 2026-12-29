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
