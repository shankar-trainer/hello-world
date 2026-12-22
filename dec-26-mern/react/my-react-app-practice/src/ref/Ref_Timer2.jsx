
import React, { useRef } from "react";

export const Ref_Timer2 = () => {
    const secondsRef = useRef(0);
    const timerRef = useRef(null);
    const displayRef = useRef(null);
    const divRef = useRef(null);

    const startTimer = () => {
        if (timerRef.current !== null) return;

        timerRef.current = setInterval(() => {
            secondsRef.current += 1;

            displayRef.current.textContent =
                `Timer: ${secondsRef.current}`;

            divRef.current.textContent =
                secondsRef.current;
        }, 1000);
    };

    return (
        <div>
            <h1 ref={displayRef}>Timer: 0</h1>

            <div ref={divRef}>0</div>

            <button onClick={startTimer}>Start</button>
        </div>
    );
};
