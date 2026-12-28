import axios from "axios"
import { useEffect, useState } from "react"

export const SearchUsers = () => {
    const [student, setStudent] = useState()
    const [roll, setRoll] = useState()
    const [status, setStatus] = useState(false)
    const [error, setError] = useState('')

    const submit = async (e) => {
        try {
            e.preventDefault()

            const response = await axios.get("http://localhost:3000/students?roll=" + roll)

            const data = await response.data

            if (data.length == 0) {
                setStatus(false)
                setError('record not found')
            }
            else {
                console.log("record found " + JSON.stringify(data))
                setStudent(data)
                setStatus(true)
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
