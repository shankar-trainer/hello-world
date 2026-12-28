import axios from "axios"
import { useEffect, useState } from "react"

export const AddStudentData = () => {
    const [roll, setRoll] = useState(0)
    const [name, setName] = useState('')
    const [subject, setSubject] = useState('')
    const [student, setStatus] = useState([])
    const [student1, setStudent1] = useState([])

    useEffect(() => {
        const getStudent = async () => {
            const response = await axios.get("http://localhost:3000/students")
            setStudent1(response.data)
        }
        getStudent()
        setStatus(true)
    },
        [student1]
    )


    const submit = async (e) => {
        e.preventDefault()

        const new1 = {
            roll,
            name,
            subject
        }
        const response = await axios.post("http://localhost:3000/students", new1)
        const data = await response.data
        setStudent(data)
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

                <table className="table table-bordered table-striped bg-success text-light mt-5 ">
                    <tr>
                        <th>roll</th>
                        <th>name</th>
                        <th>subject</th>
                    </tr>
                    {
                        student1.map(a => (
                            <tr>
                                <td>{a.roll}</td>
                                <td>{a.name}</td>
                                <td>{a.subject}</td>
                            </tr>
                        ))
                    }
                </table>

            </form>
        </div>
    )


}