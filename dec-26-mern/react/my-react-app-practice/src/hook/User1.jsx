import { useState } from "react"

export const User1 = () => {
    const [id,setId]=useState(10001)
    const [name,setName]=useState('ram kumar')
    const [salary,setSalary]=useState(30000)
    return (
        <div className="container">
            <div className="bg-info m-5 p-5 w-50">
            User1 Details 
            <div>Id is {id}</div>
            <div>Name is {name}</div>
            <div>Salary is {salary}</div>
            <div>
                <button type="button" className="btn btn-primary" onClick={()=>setId(12000)}>change id</button>
                <button type="button" className="btn btn-primary ms-1" onClick={()=>setName('sulabh parsad')}>change name</button>
                <button type="button" className="btn btn-primary ms-1" onClick={()=>setSalary(45000)}>change salary</button>
                <div>
                <button type="button" className="btn btn-primary mt-1" onClick={
                    ()=>{setId(10001);
                    setName('ram kumar');
                    setSalary(30000)
                    }
                    }>reset user1</button>
                </div>
                <div>
                <button type="button" className="btn btn-primary mS-1" onClick={
                    ()=>{setId(18000);
                    setName('amit gupta');
                    setSalary(50000)
                    }
                    }>change user1</button>
                </div>


            </div>
            </div>
        </div>
    )

}