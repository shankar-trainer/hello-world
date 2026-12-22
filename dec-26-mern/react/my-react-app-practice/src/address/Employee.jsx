import { useState } from "react";

export const Employee = () => {
    const [msg, setMsg] = useState("");
    const [emp, setEmp] = useState({});
    const [error, setError] = useState({});

    const submit = (e) => {
        e.preventDefault();
    }

    return (
        <div className="container">
            <form>
            <div className="row">
                <label>enter id</label>
                <input onChange={
                    (e) => {
                        const value = e.target.value;
                        setEmp({ ...emp, id: e.target.value })
                        if (value === "") {
                            setError({ ...error, id: "id is required" })
                        }
                        

                    }
                }></input>
                {error.id && <span style={{ color: "red" }}>{error.id}</span>}
            </div>

            <div className="row">
                <button type="submit">add record</button>
                <button type="reset">cancel record</button>
            </div>
            </form>
        </div>
    )

}
