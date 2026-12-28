import { useState } from "react"

// named export
export const Person = () => {
  const [id, changeId] = useState(1000019)
  const [name, changeName] = useState('surekha parsad')
  const [salary, changeSalary] = useState(30000)

  const changeid = () => changeId(90001);

  const changePerson = () => {
    changeId(999999);
    changeName("mamta yadav");
    changeSalary(67000)
  }

  const resetperson = () => {
    changeId(1000019);
    changeName("surekha parsad");
    changeSalary(30000)
  }

  return (
    <div className="container  p-5 m-5 w-75 bg-secondary">
      <table className="table table-bordered table-stripped bg-success text-light">
        <tr>
          <td colSpan="3">Person Component</td>
        </tr>
        <tr>
          <td>
            Id is {id}</td>
          <td>Name is {name}</td>
          <td>Salary is {salary}</td>
        </tr>
      </table>
      <div>
        <button onClick={changeid}>changeid</button>
        <button onClick={() => changeName('sunita sinha')} className="ms-1">change name</button>
        <button onClick={() => changeSalary(23000)} className="ms-1">changeSalary</button>
      </div>

      <div>
        <button className="btn btn-primary mt-2" onClick={changePerson} >change person</button>
      </div>
           <div>
        <button className="btn btn-primary mt-2" onClick={resetperson} >reset person</button>
      </div>

    </div>
  )
}