import { useEffect, useState } from "react";

export const Address = (props) => {
    const [clock, startClock] = useState(new Date().toLocaleTimeString())
    const [time, startTimer] = useState(1)
    const [addr, setAddr] = useState({ "id": 1, "city": "noida", "state": "up" })

    useEffect(() => {
        console.log('use effect called ')
        console.log('address is  ' + JSON.stringify(addr))
        document.title = 'hooks program'
        startClock1();
    })


    const changeId = () => {
        setAddr(
            {
                ...addr,
                id: 10001
            }
        )
    }


const clockInterval = useRef(null);

const startClock1 = () => {
    if (clockInterval.current) return;

    clockInterval.current = setInterval(() => {
        startClock(new Date().toLocaleTimeString());
    }, 1000);
};

const stopClock1 = () => {
    clearInterval(clockInterval.current);
    clockInterval.current = null;
};


const timerInterval = useRef(null);

const startTimer1 = () => {
    if (timerInterval.current) return;

    timerInterval.current = setInterval(() => {
        startTimer(p => p + 1);
    }, 1000);
};

const stopTimer1 = () => {
    clearInterval(timerInterval.current);
    timerInterval.current = null;
};

    const changeAddress = () => {
        setAddr({ ...addr, id: 90000777, "city": "lucknow", "state": "uttar pardesh" })
    }
    return (
        <div className="container border-primary w-50 p-5 m-5 bg-secondary text-light">
            <div className="row border border-warning">
                <p className="col border border-light mt-2 ms-2">Timer is {time}</p>
                <p className="col border border-light ms-1 mt-2 me-2">{clock}</p>
            </div>

            <div className="row border border-light p-5">
                Address is  {JSON.stringify(addr)}
            </div>

            <div className="row border border-light p-2 mt-2">
            <p> id is {addr.id} </p>
            <p> city is {addr.city} </p>
            <p> state is {addr.state} </p>
            <p>Country is {props.country}</p>
            <p><button onClick={changeId}>change id </button>
                <button onClick={changeAddress}>change address </button></p>
            <button onClick={startTimer1}
            className="w-25">start timer </button>
            </div>
        </div>
    )
}