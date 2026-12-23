import { useEffect, useRef, useState } from "react"

export const Form_Validate1 = () => {
    const name = useRef(null)
    const pass = useRef(null)
    const [status, setStatus] = useState(false)
    const status1 = useRef(null)

    useEffect(() => {
        if (status) {
            const name1 = name.current.value
            const pass1 = pass.current.value
    
            status1.current.innerHTML =
                `<p>name is ${name1}</p><p>password is ${pass1}</p>`
        }
    }, [status])
    
    const submit = (e) => {

        e.preventDefault();
        const name1 = name.current.value
        const pass1 = pass.current.value
          if (name1.length == 0) {
            alert("name is blank")
            name.current.focus()
            return
        }
        else if (pass1.length == 0) {
            alert("pass is blank")
            pass.current.focus()
            return
        }
        else {
            alert("name is " + name1 + "\npass is " + pass1)
            setStatus(true)
            //  status1.current.innerHTML = `<p> name is ${name1}<p>password is ${pass1}`
        }
    }

    return (
        <>
            <form onSubmit={submit}>
                <div>
                    enter name <input ref={name} />
                </div>
                <div>
                    enter pass <input type="password" ref={pass} />
                </div>
                <div>
                    <button type="submit"> submit</button>
                </div>
            </form>

            {status &&
                <div style={{ "margin-top": "10pt", "border": "solid", "padding": "10pt", "width": "30%" }} ref={status1}>
                </div>
            }
        </>
    )

}