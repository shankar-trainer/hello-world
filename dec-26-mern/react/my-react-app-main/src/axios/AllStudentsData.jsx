import axios from "axios"
import { useState } from "react"
import { useEffect } from "react"

export const AllStudentData = () => {
    const [student, setStudent] = useState([])

    useEffect(() => {
        const getStudent = async () => {
            const response = await axios.get("http://localhost:3000/students")
            setStudent(response.data)
        }
        getStudent()
    },
        [student]
    )

    return (
        <div className="container p-5 m-5 w-50 border border-primary">
            <table className="table table-bordered table-striped bg-success text-light ">
                <tr>
                    <th>roll</th>
                    <th>name</th>
                    <th>subject</th>
                </tr>
                {
                    student.map(a=>(
                        <tr>
                            <td>{a.roll}</td>
                            <td>{a.name}</td>
                            <td>{a.subject}</td>
                        </tr>
                    ))
                }
            </table>

            {
                JSON.stringify(student)
            }
        </div>
    )

}