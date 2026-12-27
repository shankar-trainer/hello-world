
import { useState } from "react"


function AddStudent() {

    const [form, setForm] = useState({
        roll: 0,
        name: '',
        subject: ''
    })

    const [roll, setRoll] = useState(0)
    const [name, setName] = useState('')
    const [subject, setSubject] = useState('')

    async function add(student) {
        try {
            const response = await fetch(
                'http://localhost:3000/students',
                {
                    method: 'POST',
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(student)
                }
            )

            if (response.ok) {
                alert("Record added successfully")
                
                setRoll(0)
                setName('')
                setSubject('')
            } else {
                alert("Failed to add record")
            }
        }
        catch (error) {
            console.log("Some error " + error)
        }
    }

    const submit = (e) => {
        e.preventDefault()

        const student = {
            roll: Number(roll),
            name: name,
            subject: subject
        }

        console.log(student)

        add(student)
    }

    return (
        <>
            <h1>Add Student Program</h1>

            <form onSubmit={submit}>

                <div>
                    <label>Enter roll</label>
                    <input
                        type="number"
                        value={roll}
                        onChange={(e) => setRoll(e.target.value)}
                    />
                </div>

                <div>
                    <label>Enter name</label>
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div>
                    <label>Enter subject</label>
                    <input
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                    />
                </div>

                <div>
                    <button type="submit">
                        Add Record
                    </button>
                </div>

            </form>
        </>
    )
}

export default AddStudent
