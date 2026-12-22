import { useEffect, useState } from "react"

export const Student = () => {
    const [student, setStudent] = useState([])

    const [form, setForm] = useState({ name: "", email: "", course: "" })
    const getStudent = async () => {
        const response = await fetch("http://localhost:3000/students")
        const data = await response.json()
        setStudent(data)
    }

    useEffect(() => {
        getStudent()
    },
    []
    )

    return(
        <>
        {JSON.stringify(student)}
        </>
    )
} 