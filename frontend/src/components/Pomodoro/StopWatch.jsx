import React, { useState, useEffect, useRef } from "react";

function Stopwatch() {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const intervalIdRef = useRef(null);
  const startTimeRef = useRef(0);

  useEffect(() => {
    if (isRunning) {
      intervalIdRef.current = setInterval(() => {
        setElapsedTime(Date.now() - startTimeRef.current);
      }, 10);
    }

    return () => {
      if (intervalIdRef.current) {
        clearInterval(intervalIdRef.current);
      }
    };
  }, [isRunning]);

  function start() {
    setIsRunning(true);
    startTimeRef.current = Date.now() - elapsedTime;
  }

  function stop() {
    setIsRunning(false);
  }

  function reset() {
    setElapsedTime(0);
    setIsRunning(false);
  }

  function formatTime() {
    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
    let seconds = Math.floor((elapsedTime / 1000) % 60);
    let milliseconds = Math.floor((elapsedTime % 1000) / 10);

    const pad = (num) => String(num).padStart(2, "0");

    return `${pad(minutes)}:${pad(seconds)}:${pad(milliseconds)}`;
  }

  return (
    <div>
      <div className="justify-items-center">
        <div className="m-2 p-5 text-white text-5xl bg-gray-800 rounded-2xl">
          {formatTime()}
        </div>
        <div>
          <button
            onClick={start}
            className="m-2 bg-green-600 px-7 py-3 rounded-2xl"
          >
            Start
          </button>
          <button
            onClick={stop}
            className="m-2 bg-red-500 px-7 py-3 rounded-2xl"
          >
            Stop
          </button>
          <button
            onClick={reset}
            className="m-2 bg-blue-400 px-7 py-3 rounded-2xl"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default Stopwatch;
