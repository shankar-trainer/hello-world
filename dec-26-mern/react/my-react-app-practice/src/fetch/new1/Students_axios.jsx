import { useEffect, useState } from "react";
import axios from "axios";
export const Students_axios = () => {

    const [data3, setData3] = useState([])
    const [error, setError] = useState()
//    const [loading, setLoading] = useState(true)

    useEffect(() => {
        axios.get("http://localhost:3000/students").then((response) => {
            setData3(response.data)
        }).catch(e => {
            setError(e)
            // setLoading(false)
        }).finally(() => {
  //          setLoading(false);
        });


        // const response = await fetch("http://localhost:3000/students")
        // const data = await response.json()
        // setData3(data)
    }, [])
    //if (loading) return <p>Loading</p>
    if (error) return <p>{error.message}</p>
    return (
        <>
            {JSON.stringify(data3)}
            <table>
                <tr>
                    <th>roll</th>
                    <th>name</th>
                    <th>subject</th>
                </tr>

                {
                    data3.map(e => 
                        <tr>
                            <td>{e.roll}</td>
                            <td>{e.name}</td>
                            <td>{e.subject}</td>
                        </tr>
                    )
                }
            </table>
        </>
    )
}