import { useState } from "react";

export const Address = (props) => {
    const [time,startTimer]=useState(1)
    const [addr, setAddr] = useState({ "id": 1, "city": "noida", "state": "up" })
    const changeId = () => {
        setAddr(
            {
                ...addr,
                id: 10001
            }
        )
    }

    const startTimer1=()=>{
        startTimer(()=>{
            setInterval(() => {
                startTimer(p=>p+1)
            }, 1000)
        })
    }
    //const addr1={};
    //const addr2={};

    const changeAddress=()=>{
      //  addr1=addr
        setAddr({...addr, id:90000777,"city":"lucknow","state":"uttar pardesh"})
       // addr2=addr
    }
    return (
        <div className="container border-primary w-50 p-5 m-5 bg-info text-danger">
            <p>Timer is {time}</p>
            Address is  {JSON.stringify(addr)}
            <p> id is {addr.id} </p>
            <p> city is {addr.city} </p>
            <p> state is {addr.state} </p>
            <p>Country is {props.country}</p>

            <p><button onClick={changeId}>change id </button>
            <button onClick={changeAddress}>change address </button></p>
           
            <button onClick={startTimer1}>start timer </button>
           
            <button onClick={()=>{
            setInterval(() => {
                startTimer(p=>p+1)
            }, 1000)
        }}>start timer1 </button>
           
            {/* {JSON.stringify(addr1)}<p></p>
            {JSON.stringify(addr2)} */}
        </div>
    )
}