import { useState } from "react"

export const  StudentSearch=()=>{
const [roll,setRoll]=useState()
const [status,setStatus]=useState(false)
const [student,setStudent]=useState()
const [error,setError]=useState()

    async function search(roll) {
        try {
            
            const response = await fetch("http://localhost:3000/students?roll="+roll)

            const data = await response.json()
            console.log(JSON.stringify(data))
            if(response.ok){
              setStatus(true)
              setStudent(data)
            }
            
            else {
                setStatus(false)
                setStudent()
                setError('record not found')
            }
        }
        catch (error) {
            setError('unable to fetch record ' + error)
        }
    }
     const submit=async(e)=>{
        e.preventDefault();
        console.log('roll is '+roll)
        alert('roll is '+roll)
        search(roll)  
     }

    return (
        <div className="container">
            <h1>Search Student Program</h1>

            <form onSubmit={submit} className="border border-primary w-50 p-5 ">

                <div className="row">
                    <label className="col">Enter roll</label>
                    <input className="col"
                        type="number"
                        value={roll}
                        onChange={(e) => 
                            setRoll(e.target.value)
                        }
                    />
                </div>

                <div className="row">
                    <button type="submit" className="col-md-4 btn btn-success">
                        Search Record
                    </button>
                </div>

            </form>
            {
                status && JSON.stringify(student)
            }

            {
                error
            }
            </div>

 )
}