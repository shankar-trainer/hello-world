import { useEffect, useState } from "react"

export const Student_Search = () => {
    const [student, setStudent] = useState()
    const [roll, setRoll] = useState()
    const [status, setStatus] = useState(false)
    const [error, setError] = useState('')

    const submit = async (e) => {
        try {
            e.preventDefault()
            //http://localhost:3000/students/10001 
            //http://localhost:3000/students/"+roll  it will do by default  with id not roll

            console.log("http://localhost:3000/students?roll=" + roll)
            const response = await fetch("http://localhost:3000/students?roll=" + roll)

            const data = await response.json()

            if (response.ok) {
                console.log("record found " + JSON.stringify(data))
                setStudent(data)
                setStatus(true)
            }
            else {
                throw new Error('something went wrong')
            }
            if (data.length == 0) {
                setStatus(false)
                setError('record not found')
            }
            else {
                setError('')
            }

        }
        catch (error) {
            setError(error)
        }
    }

    return (
        <div className="container">

            <form onSubmit={submit} className="w-50 m-5">
                <div className="row">
                    <label className="col-md-4">Enter Roll</label>

                    <input value={roll}
                        className="col-md-8"
                        onChange={(e) => {
                            setRoll(e.target.value)
                        }}></input>

                </div>

                <div>
                    <button type="submit">search</button>
                    <button type="reset">reset</button>
                </div>

            </form>
            {status &&
                <div>

                    found {JSON.stringify(student)}
                </div>
            }

            {
                error
            }
        </div>
    )

}
