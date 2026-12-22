The issue is that React state variables should not be modified directly, and normal variables declared inside a component do not preserve their values across re-renders.

You want to store:

- addr1: Address before changing.
- addr2: Address after changing.

The best solution is to use React state (useState) for both variables.

Corrected code

jsx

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

Important concept: Why use {...addr}?

Consider this:

jsx

setAddr1(addr);

This stores a reference to the same object.

But:

jsx

setAddr1({ ...addr });

This creates a shallow copy of the object.

For your example, this is sufficient because all the properties (id, city, state) are primitive values.

Expected output

Initially:

javascript

Current Address:
{ id: 1, city: "noida", state: "up" }

Address Before Change:
{}

Address After Change:
{}

After clicking Change Address:

javascript

Current Address:
{ id: 90000777, city: "lucknow", state: "uttar pradesh" }

Address Before Change:
{ id: 1, city: "noida", state: "up" }

Address After Change:
{ id: 90000777, city: "lucknow", state: "uttar pradesh" }

One important React concept to remember:

Variable type | Purpose
useState | Stores data and triggers re-render when updated
useRef | Stores data without triggering re-render
Normal variable | Does not preserve its value across component re-renders

For your requirement, useState is the right choice because you want to display both addresses whenever they change.