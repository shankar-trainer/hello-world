import { useEffect, useState } from "react"

export const Student_Add = () => {
    const [student, setStudent] = useState([])
    const [roll, setRoll] = useState()
    const [name, setName] = useState()
    const [subject, setSubject] = useState()

    useEffect(() => {
        const allstudent=async ()=>{
//        console.log('called')
        const response = await fetch("http://localhost:3000/students")
        const data = await response.json()
        setStudent(data)
//        console.log(JSON.stringify(data))
        }

        allstudent();
    },[student]
)

    return (
        <div className="container">
            
<form>


</form>

            <table className="table table-bordered">
                <tr>
                    <th>roll</th>
                    <th>name</th>
                    <th>subject</th>
                </tr>
                {
                    student.map(s => (
                        <tr>
                            <td>{s.roll}</td>
                            <td>{s.name}</td>
                            <td>{s.subject}</td>
                        </tr>

                    ))
                }
            </table>
        </div>
    )

}
