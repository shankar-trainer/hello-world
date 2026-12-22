
import React, { useRef } from "react";

// only useRefs
export const Ref_Timer1 = () => {
    const secondsRef = useRef(0);
    const timerRef = useRef(null);
    const displayRef = useRef(null);

    const startTimer = () => {
        if (timerRef.current !== null) return;

        timerRef.current = setInterval(() => {
            secondsRef.current += 1;

            displayRef.current.innerText =
                `Timer: ${secondsRef.current} seconds`;

        }, 1000);
    };

    const stopTimer = () => {
        clearInterval(timerRef.current);
        timerRef.current = null;
    };

    const resetTimer = () => {
        stopTimer();
        secondsRef.current = 0;
        displayRef.current.innerText = "Timer: 0 seconds";
    };

    return (
        <div>
            <h1 ref={displayRef}>
                Timer: 0 seconds
            </h1>

            <button onClick={startTimer}>Start</button>
            <button onClick={stopTimer}>Stop</button>
            <button onClick={resetTimer}>Reset</button>
        </div>
    );
};
