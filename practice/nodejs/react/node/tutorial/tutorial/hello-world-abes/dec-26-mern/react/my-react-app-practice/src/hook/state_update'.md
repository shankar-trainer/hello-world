The problem is that setInterval() repeatedly uses the old value of time because of a stale state closure.

In React, use the functional state update form:

jsx

timer(prevTime => prevTime + 1)

This always gets the latest state value.

Corrected code

jsx

import { useState } from "react";

function Counter1() {
    const [c, increment] = useState(0);
    const [time, timer] = useState(1);

    const increment10 = () => increment(c + 10);

    return (
        <div>
            <div className="container border border-primary p-5 w-25">
                Counter is {c}
                <p>Timer is {time}</p>

                <button
                    className="btn btn-primary"
                    onClick={() => increment(c + 1)}>
                    increment
                </button>

                <button
                    className="btn btn-primary mt-5"
                    onClick={increment10}>
                    increment by 10
                </button>
            </div>

            <div className="container border border-primary p-5 w-25">
                <button
                    className="btn btn-primary mt-5"
                    onClick={() => {
                        setInterval(() => {
                            timer(prevTime => prevTime + 1);
                        }, 1000);
                    }}>
                    Start Timer
                </button>
            </div>
        </div>
    );
}

export default Counter1;

Important: Understand the difference

1. Normal state update

    jsx

    timer(time + 1);

    Uses the time value captured when the function runs.

2. Functional state update

    jsx

    timer(prevTime => prevTime + 1);

    Uses the latest state value. This is recommended when updating state based on its previous value.

    One more improvement

    Your current code creates a new interval every time you click Start Timer.

    To prevent multiple timers, you should use useEffect and clearInterval() or store the interval ID using useRef.

    I can show you how to implement Start, Stop and Reset Timer buttons using React hooks.



---
You can use useRef() to store the interval ID and clearInterval() to stop the timer.

Here is your updated code with Start Timer, Stop Timer and Reset Timer.

Complete React code

jsx

import { useState, useRef } from "react";

function Counter1() {
    const [c, increment] = useState(0);
    const [time, timer] = useState(1);

    const intervalRef = useRef(null);

    const increment10 = () => increment(c + 10);

    // Start Timer
    const startTimer = () => {
        if (intervalRef.current !== null) return;

        intervalRef.current = setInterval(() => {
            timer(prevTime => prevTime + 1);
        }, 1000);
    };

    // Stop Timer
    const stopTimer = () => {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
    };

    // Reset Timer
    const resetTimer = () => {
        stopTimer();
        timer(1);
    };

    return (
        <div>
            <div className="container border border-primary p-5 w-25">
                Counter is {c}
                <p>Timer is {time}</p>

                <button
                    className="btn btn-primary"
                    onClick={() => increment(c + 1)}>
                    Increment
                </button>

                <button
                    className="btn btn-primary mt-5"
                    onClick={increment10}>
                    Increment by 10
                </button>
            </div>

            <div className="container border border-primary p-5 w-25">
                <button
                    className="btn btn-success mt-2"
                    onClick={startTimer}>
                    Start Timer
                </button>

                <button
                    className="btn btn-danger mt-2 ms-1"
                    onClick={stopTimer}>
                    Stop Timer
                </button>

                <button
                    className="btn btn-warning mt-2 ms-1"
                    onClick={resetTimer}>
                    Reset Timer
                </button>
            </div>
        </div>
    );
}

export default Counter1;

Understand three important concepts

1. useRef()

jsx

const intervalRef = useRef(null);

- Stores the interval ID.
- Does not cause a component re-render when its value changes.

2. setInterval()

jsx

intervalRef.current = setInterval(() => {
    timer(prevTime => prevTime + 1);
}, 1000);

Runs the callback every 1000 milliseconds (1 second).

3. clearInterval()

jsx

clearInterval(intervalRef.current);
intervalRef.current = null;

Stops the timer and clears the stored interval ID.

Expected behavior

- Start: Timer increases every second.
- Stop: Timer stops at its current value.
- Reset: Timer stops and returns to 1.
- Start again: Timer resumes from its current value.

Important React conceptuseRef() is useful for storing values such as timer IDs that need to persist between renders but should not themselves trigger re-renders.