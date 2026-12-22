import { useEffect, useState } from "react"

export const Student = () => {

    const [student, setStudent] = useState([])

    const [form, setForm] = useState({
        name: "",
        email: "",
        course: ""
    })

    const [editId, setEditId] = useState(null)

    const API = "http://localhost:3000/students"

    // GET - Fetch all students
    const getStudent = async () => {
        try {
            const response = await fetch(API)
            const data = await response.json()
            setStudent(data)
        } catch (error) {
            console.log("Error fetching students:", error)
        }
    }

    // POST - Add student
    const addStudent = async () => {
        try {
            const response = await fetch(API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(form)
            })

            if (response.ok) {
                setForm({ name: "", email: "", course: "" })
                getStudent()
            }
        } catch (error) {
            console.log("Error adding student:", error)
        }
    }

    // PUT - Update student
    const updateStudent = async (id) => {
        try {
            const response = await fetch(`${API}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(form)
            })

            if (response.ok) {
                setForm({ name: "", email: "", course: "" })
                setEditId(null)
                getStudent()
            }
        } catch (error) {
            console.log("Error updating student:", error)
        }
    }

    // DELETE - Delete student
    const deleteStudent = async (id) => {
        try {
            const response = await fetch(`${API}/${id}`, {
                method: "DELETE"
            })

            if (response.ok) {
                getStudent()
            }
        } catch (error) {
            console.log("Error deleting student:", error)
        }
    }

    // Handle input changes
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault()

        if (editId !== null) {
            updateStudent(editId)
        } else {
            addStudent()
        }
    }

    // Load student data into form for editing
    const editStudent = (item) => {
        setForm({
            name: item.name,
            email: item.email,
            course: item.course
        })

        setEditId(item.id)
    }

    // GET API on component mount
    useEffect(() => {
        getStudent()
    }, [])

    return (
        <>
            {JSON.stringify(student)}
        </>
    )
}
