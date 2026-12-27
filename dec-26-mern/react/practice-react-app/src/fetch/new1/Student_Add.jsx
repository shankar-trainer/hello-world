import { useEffect, useState } from "react"

export const Student_Add = () => {
    const [student, setStudent] = useState([])
    const [student1, setStudent1] = useState({})
    const [roll, setRoll] = useState()
    const [name, setName] = useState()
    const [subject, setSubject] = useState()

    useEffect(() => {
        const allstudent = async () => {
            //        console.log('called')
            const response = await fetch("http://localhost:3000/students")
            const data = await response.json()
            setStudent(data)
            //        console.log(JSON.stringify(data))
        }

        allstudent();
      }, [student]
    )

    const submit = async (e) => {
        e.preventDefault()
        const new1 = { roll, name, subject }
        //or 
        setStudent1({
            roll: roll,
            name: name,
            subject: subject
        })

        const response = await fetch("http://localhost:3000/students", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },

            body: {
                student1
            }
        })
        const data=await response.json()
        console.log("record added "+JSON.stringify(data))
     }



        return (
            <div className="container">

                <form onSubmit={submit} className="w-50 m-5">
                    <div className="row">
                        <label className="col-md-4">Enter id</label>

                        <input value={roll}
                            className="col-md-8"
                            onChange={(e) => {
                                setRoll(e.target.value)
                            }}></input>

                    </div>

                    <div className="row mt-2">
                        <label className=" col-md-4">Enter name</label>
                        <input value={name}
                            className="col-md-8"
                            onChange={(e) => {
                                setName(e.target.value)
                            }}></input>
                    </div>


                    <div className="row mt-2">
                        <label className="col-md-4">Enter Subject</label>

                        <input value={subject}
                            className="col-md-8"
                            onChange={(e) => {
                                setSubject(e.target.value)
                            }}></input>

                    </div>
                    <div>
                        <button type="submit">add</button>
                        <button type="reset">reset</button>

                    </div>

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
