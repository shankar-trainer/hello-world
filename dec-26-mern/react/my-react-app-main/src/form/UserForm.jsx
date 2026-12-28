import { useState } from "react"

export const UserForm = () => {
    const [id, setId] = useState(null)
    const [iderr, setErrorId] = useState(null)

    const [name, setName] = useState("")
    const [nameerr, setErrorName] = useState(null)

    const [status, setStatus] = useState(false)
    const submit = (e) => {
        e.preventDefault()
        setStatus(true)
    }
    
    const showhide = (e) => {
        setStatus(p=>!p)
    }

    const hideIt = (e) => {
        setStatus(false)
    }
    
    const resetIt = (e) => {
        setId(0)
        setName("")
        setStatus(false)
    }


    const nameChange = (e) => {
        e.preventDefault()
        var name1 = e.target.value
        setName(name1)
        // if(name1.length==0)
        if (!name1.trim()) {
            setErrorName("name is blank ")
        }
        else {
            setErrorName(" ")
        }
    }

    return (
        <div className="container">
            <form className="bg-light text-dark p-5 m-5 border border-success" onSubmit={submit}>
                <h1>User Form</h1>
                <div className="row">
                    <label className="col-md-3">enter id (10000- 50000)</label>
                    <input className="col-md-4" value={id}
                        onChange={(event) => {
                            var id1 = event.target.value
                            setId(id1)
                            if (id1 == "") {
                                setErrorId("id is blank")
                            }
                            else if (id1 <= 0) {
                                setErrorId("id is zero or negative")
                            }
                            else if (isNaN(id1)) {
                                setErrorId("id is not a number")
                            }
                            else if (id1 < 10000 || id1 > 50000) {
                                setErrorId("id must between 10000 - 50000")
                            }
                            else {
                                setErrorId("")
                            }
                        }}
                    ></input>
                    <span className="col-md-5 text-danger">{iderr}</span>
                </div>

                <div className="row">
                    <label className="col-md-3">enter name (10- 20 chars)</label>
                    <input className="col-md-4" value={name} onChange={nameChange}></input>
                    <span className="col-md-5 text-danger">{nameerr}</span>
                </div>

                <div className="mt-2">
                    <input type="submit" className="btn btn-primary"></input>
                    <input type="reset" className="btn btn-primary ms-2" value="reset"
                    onClick={resetIt}
                    ></input>
                    <input type="button" className="btn btn-primary ms-2" value="hide" onClick={hideIt}></input>
                    <input type="button" className="btn btn-primary ms-2" value="showhide" onClick={showhide}></input>
                </div>
            </form>

            {
                status &&
                <div className="border border-secondary w-25 p-5">
                    <div>id is {id}</div>
                    <div>name is {name}</div>
                </div>
            }
        </div>
    )
}