import { useEffect, useState } from "react"

export const Students = () => {
    const [data1, setData1] = useState([])
    const [data2, setData2] = useState([])
    const [data3, setData3] = useState([])
    const [error, setError] = useState()

    const [status, setStatus] = useState(true)

    const [form, setForm] =  useState({
        "roll": 0,
        "name": "",
        "subject": "",
    })

    // using Promise way 
    const getStudent1 = () => {
        fetch("http://localhost:3000/students").then(result => result.json()).then(data => {
            setData1(data)
        })
    }

    const getStudent2 = async () => {
        const response = await fetch("http://localhost:3000/students")
        const data = await response.json()
        setData2(data)
    }

    const getStudent3 = async () => {
        try {
            const response = await fetch("http://localhost:3000/students")
            const data = await response.json()
            setData3(data)
        }

        catch (error) {
            setError("problem in faiching data" + error)
        }
    }

    const addStudent = async () => {
        const response = await fetch("http://localhost:3000/students", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(form)
        }
        )
        if (response.ok) {
            getStudent3()
        }

    }

    useEffect(() => {
        getStudent1()
        getStudent2()
        getStudent3()
    })

    return (
        <div className="container">

            <div className="p-2 m-2 m-25 border border-secondary">{JSON.stringify(data1)}</div>
            <div className="p-2 m-2 m-25 border border-secondary">{JSON.stringify(data2)}</div>
            <div className="p-2 m-2 m-25 border border-secondary">{JSON.stringify(data3)}</div>
            <div className="p-2 m-2 m-25 border border-secondary">{JSON.stringify(error)}</div>

            {
                status && '<p>added' +
                JSON.stringify(data3)

            }


        </div>
    )
}