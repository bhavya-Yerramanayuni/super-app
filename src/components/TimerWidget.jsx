import { useState, useEffect } from "react";

function TimerWidget() {
    const [seconds, setSeconds] = useState(0);
    const [running, setRunning] = useState(false);

    useEffect(() => {
        let timer;

        if (running && seconds > 0) {
            timer = setInterval(() => {
                setSeconds((prev) => prev - 1);
            }, 1000);
        }

        if (seconds === 0 && running) {
            setRunning(false);
            alert("Time is up!");
        }

        return () => clearInterval(timer);
    }, [running, seconds]);

    return (
        <div className="bg-[#1E2343] text-white rounded-xl p-6 shadow-lg">
            <h2 className="text-xl font-bold mb-4">
                Timer
            </h2>

            <div className="text-6xl font-bold text-center mb-6">
                {seconds}s
            </div>

            <input
                type="number"
                placeholder="Enter seconds"
                className="w-full p-3 rounded mb-4 bg-white text-black border"
                onChange={(e) =>
                    setSeconds(Number(e.target.value))
                }
            />

            <div className="flex justify-center gap-3">
                <button
                    onClick={() => setRunning(true)}
                    className="bg-green-500 px-4 py-2 rounded"
                >
                    Start
                </button>

                <button
                    onClick={() => setRunning(false)}
                    className="bg-yellow-500 px-4 py-2 rounded"
                >
                    Pause
                </button>

                <button
                    onClick={() => {
                        setRunning(false);
                        setSeconds(0);
                    }}
                    className="bg-red-500 px-4 py-2 rounded"
                >
                    Reset
                </button>
            </div>
        </div>
    );
}

export default TimerWidget;