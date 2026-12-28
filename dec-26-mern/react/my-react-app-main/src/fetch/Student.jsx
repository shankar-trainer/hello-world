import { useState } from "react"
import { useEffect } from "react"

export const Student = () => {
    const [student, setStudent] = useState([])
    const [student1, setStudent1] = useState([])
    const [error, setError] = useState('')
    const [error1, setError1] = useState('')
    const [status, setStatus] = useState(false)
    const [status1, setStatus1] = useState(false)

    async function studentData() {
        try {
            var response = await fetch("http://localhost:3000/students")
            var data = await response.json()
            setStatus1(true)
            setStudent1(data)
        }
        catch (error) {
            setError1('unable to fetch record ' + error)
        }
    }

    useEffect(() => {
        // Promise way     
        fetch("http://localhost:3000/students").then((result) => result.json()).then((data) => {
            console.log(JSON.stringify(data))
            setStudent(data)
            setStatus(true)
        }).catch(error => {
            setError('some problem ' + error)
        })
        studentData()
    },[])
    return (
        <>
            <div className="container border border-success w-75 m--5 p-5 bg-info">
                {status && JSON.stringify(student)}
                <hr>
                </hr>
                <p>Using async fetch </p>
                {status1 && JSON.stringify(student1)}

                {error}
                <p></p>
                {error1}

                <hr></hr>
                {status && <h1> using table </h1> &&
                    <table className="table table-bordered table-striped ">
                        <tr>
                            <th>roll</th>
                            <th>name</th>
                            <th>subject</th>
                        </tr>
                        {
                            student.map(s =>
                                <tr>
                                    <td>{s.roll}</td>
                                    <td>{s.name}</td>
                                    <td>{s.subject}</td>
                                </tr>
                            )
                        }
                    </table>
                }
            </div>
        </>
    )
}