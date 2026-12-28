
import { useEffect, useState } from "react"

function AddStudent() {

    const [roll, setRoll] = useState(0)
    const [name, setName] = useState('')
    const [subject, setSubject] = useState('')
    const [student, setStudent] = useState([])

    useEffect(() => {
        fetch("http://localhost:3000/students").then((result) => result.json()).then((data) => {
            console.log(JSON.stringify(data))
            setStudent(data)
        })
    }, [student])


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
        <div className="container">
            <h1>Add Student Program</h1>

            <form onSubmit={submit} className="border border-primary w-50 p-5 ">

                <div className="row">
                    <label className="col">Enter roll</label>
                    <input className="col"
                        type="number"
                        value={roll}
                        onChange={(e) => setRoll(e.target.value)}
                    />
                </div>

                <div className="row">
                    <label className="col">Enter name</label>
                    <input className="col"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className="row">
                    <label className="col">Enter subject</label>
                    <input className="col"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                    />
                </div>

                <div className="row">
                    <button type="submit" className="col-md-4 btn btn-success">
                        Add Record
                    </button>
                </div>

            </form>

            <table className="table table-bordered table-striped w-50 bg-info mt-5">
                <tr>
                    <th>roll</th>
                    <th>name</th>
                    <th>subject</th>
                </tr>
                {
                    student.map((a) =>
                        <tr>
                            <td>{a.roll}</td>
                            <td>{a.name}</td>
                            <td>{a.subject}</td>
                        </tr>
                    )
                }
            </table>
            <hr></hr>
            {
                JSON.stringify(student)
            }
        </div>
    )


}

export default AddStudent
