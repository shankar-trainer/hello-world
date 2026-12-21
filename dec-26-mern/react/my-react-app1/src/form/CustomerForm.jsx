import { useState } from "react"

export const CustomerForm = () => {

    const [id, setId] = useState(0)
    const [name, setName] = useState('')
    const [salary, setSalary] = useState(0)

    const [id_err, setId_Err] = useState(0)
    const [name_err, setName_Err] = useState('')
    const [salary_err, setSalary_Err] = useState(0)
    const [status, setStatus] = useState("hidden")
    const [status1, setStatus1] = useState(false)

    const onNameChange = (e) => {
        var name1 = e.target.value
        setName(name1)
        if (name1 == '' || name1.length == 0) {
            setName_Err('name is blank or empty')
        }
        else if (name1.length < 10) {
            setName_Err('name must of minimum 10 chars')
        }

        else if (name1.length > 25) {
            setName_Err('name must of maximum 25 chars')
        }
        else {
            setName_Err('')
        }
    }
    const onSalaryChange = (e) => {
        var salary1 = e.target.value
        setSalary(salary1)
        if (salary <= 0) {
            setSalary_Err('invalid salary zero or -ve')
        }
        else if (salary < 5000) {
            setSalary_Err('minumum  salary is 5000')
        }
        else if (salary > 500000) {
            setSalary_Err('maximum  salary is 500000')
        }
        else {
            setSalary_Err('')
        }

    }

    return (
        <div className="container">
            <form className="bg-info p-5 w-75 m-5">
                <div className="row">
                    <label className="col-md-4">Enter Id(10000-50000)</label>
                    <input className="col-md-4" value={id} onChange={
                        (event) => {
                            var id1 = event.target.value
                            setId(id1)
                            if (id1 == "") {
                                //alert("id is blank")
                                setId_Err("id is blank")
                            }
                            else if (id1 <= 0) {
                                setId_Err("id can not be zero or negative")
                            }

                            else if (isNaN(id1)) {
                                setId_Err("id is not a number")
                            }
                            else if ((id1 < 10000 || id1 > 50000)) {
                                setId_Err("invalid id not in the range 10000 - 50000")
                            }
                            else {
                                setId_Err("")
                            }
                        }
                    }></input>
                    <span className="col-md-4 text-danger">{id_err}</span>

                </div>

                <div className="row mt-1">
                    <label className="col-md-4">Enter Name</label>
                    <input className="col-md-4" value={name} onChange={onNameChange}></input>

                    <span className="col-md-4 text-danger">{name_err}</span>
                </div>

                <div className="row mt-1">
                    <label className="col md-4">Enter salary</label>
                    <input className="col-md-8" value={salary} onChange={onSalaryChange}></input>
                    <span className="col-md-4 text-danger">{salary_err}</span>
                </div>

                <div className="row mt-1">
                    <button type="submit" className="btn btn-success col-md-4"
                        onClick={(event) => {
                            event.preventDefault()
                            setStatus("visible")
                        }}

                    >send</button>
                    <button type="reset" className="btn btn-success col-md-4 ms-1">cancel</button>
                </div>

                <div className="row mt-1">
                    <button type="submit" className="btn btn-warning w-25"
                        onClick={(e) => {
                            e.preventDefault();
                            setStatus1(true)
                        }
                        }>
                         send1 
                    </button>

                </div>
            </form>


            <div style={{ visibility: status }} className="row w-75 bg-info p-5 m-5">
                <div className="col-md-12">Id is {id}</div>
                <div className="col-md-12">Name is {name}</div>
                <div className="col-md-12">Salary is {salary}</div>
            </div>
            {
                status1 &&

                <div className="row w-75 bg-info p-5 m-5">
                    <div className="col-md-12">Id is {id}</div>
                    <div className="col-md-12">Name is {name}</div>
                    <div className="col-md-12">Salary is {salary}</div>
                </div>
            }

        </div>
    )

}