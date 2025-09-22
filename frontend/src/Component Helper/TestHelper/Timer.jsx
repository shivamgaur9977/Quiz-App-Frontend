import { useEffect, useState } from "react";

export default function Timer() {
    const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 min countdown

    useEffect(() => {
        if (timeLeft <= 0) return;
        const interval = setInterval(() => {
            setTimeLeft((t) => t - 1);
        }, 1000);
        return () => clearInterval(interval);
    }, [timeLeft]);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s.toString().padStart(2, "0")}`;
    };

    return (
        <div className="timer-container">
            <div className="timer-icon">⏰</div>
            <div>
                <div className="timer-display" id="timerDisplay">
                    {formatTime(timeLeft)}
                </div>
                <div className="timer-label">Time Remaining</div>
            </div>
        </div>
    )
}