import { useState } from "react";

export const Address = (props) => {

    const [time, startTimer] = useState(1);

    const [addr, setAddr] = useState({
        id: 1,
        city: "noida",
        state: "up"
    });

    const [addr1, setAddr1] = useState({});
    const [addr2, setAddr2] = useState({});

    const changeId = () => {
        setAddr({
            ...addr,
            id: 10001
        });
    };

    const changeAddress = () => {

        // Store address BEFORE changing
        setAddr1({ ...addr });

        // Change address
        const newAddress = {
            ...addr,
            id: 90000777,
            city: "lucknow",
            state: "uttar pradesh"
        };

        setAddr(newAddress);

        // Store address AFTER changing
        setAddr2(newAddress);
    };

    return (
        <div className="container border-primary w-50 p-5 m-5 bg-info text-danger">

            <p>Timer is {time}</p>

            <h4>Current Address</h4>
            {JSON.stringify(addr)}

            <p>Id: {addr.id}</p>
            <p>City: {addr.city}</p>
            <p>State: {addr.state}</p>

            <p>Country: {props.country}</p>

            <button onClick={changeId}>
                Change ID
            </button>

            <button onClick={changeAddress}>
                Change Address
            </button>

            <hr />

            <h4>Address Before Change</h4>
            {JSON.stringify(addr1)}

            <h4>Address After Change</h4>
            {JSON.stringify(addr2)}

        </div>
    );
};