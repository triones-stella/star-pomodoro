"use client";
import { useState, useEffect } from "react";

export default function Pomodoro() {
  const [workTime, setWorkTime] = useState(25);
  const [breakTime, setBreakTime] = useState(5);
  const [timeLeft, setTimeLeft] = useState(workTime * 60);
  const [isWork, setIsWork] = useState(true);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsWork((w) => !w);
          return (isWork ? breakTime : workTime) * 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, isWork, workTime, breakTime]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const handleWorkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setWorkTime(val);
    if (isWork) setTimeLeft(val * 60);
  };

  const handleBreakChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setBreakTime(val);
    if (!isWork) setTimeLeft(val * 60);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-200 to-purple-300">
      <h1 className="text-4xl font-bold mb-4 text-white">{isWork ? "作業中" : "休憩中"}</h1>
      <h2 className="text-6xl font-mono mb-6 text-white">
        {minutes}:{seconds.toString().padStart(2, "0")}
      </h2>

      <div className="space-x-3 mb-6">
        <button
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          onClick={() => setIsRunning(true)}
        >
          Start
        </button>
        <button
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          onClick={() => setIsRunning(false)}
        >
          Stop
        </button>
        <button
          className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
          onClick={() => {
            setIsRunning(false);
            setTimeLeft(isWork ? workTime * 60 : breakTime * 60);
          }}
        >
          Reset
        </button>
      </div>

      <div className="space-y-3">
        <label className="flex flex-col items-center text-white">
          作業時間（分）:
          <input
            type="number"
            value={workTime}
            onChange={handleWorkChange}
            min={1}
            className="mt-1 px-2 py-1 rounded text-black w-20 text-center"
          />
        </label>
        <label className="flex flex-col items-center text-white">
          休憩時間（分）:
          <input
            type="number"
            value={breakTime}
            onChange={handleBreakChange}
            min={1}
            className="mt-1 px-2 py-1 rounded text-black w-20 text-center"
          />
        </label>
      </div>
    </div>
  );
}
