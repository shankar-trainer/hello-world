

import React, { useState, useRef } from "react";
// mix of useState and useRef
export const Ref_Timer = () => {
    const [seconds, setSeconds] = useState(0);
    const timerRef = useRef(null);

    // Start Timer
    const startTimer = () => {
        if (timerRef.current !== null) return;

        timerRef.current = setInterval(() => {
            setSeconds(prev => prev + 1);
        }, 1000);
    };

    // Stop Timer
    const stopTimer = () => {
        clearInterval(timerRef.current);
        timerRef.current = null;
    };

    // Reset Timer
    const resetTimer = () => {
        stopTimer();
        setSeconds(0);
    };

    return (
        <div>
            <h1>Timer: {seconds} seconds</h1>

            <button onClick={startTimer}>Start</button>
            <button onClick={stopTimer}>Stop</button>
            <button onClick={resetTimer}>Reset</button>
        </div>
    );
}

