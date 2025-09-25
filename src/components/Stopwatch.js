import React, { useState, useEffect } from "react";
import TimerDisplay from "./TimerDisplay";
import Controls from "./Controls";
import Laps from "./Laps";

function Stopwatch() {
  
  const [time, setTime] = useState(() => Number(localStorage.getItem("time")) || 0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState(() => {
    const saved = localStorage.getItem("laps");
    return saved ? JSON.parse(saved) : [];
  });

  
  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTime((prev) => prev + 10); 
      }, 10);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  // save time and laps to local storage whenever their value changes
  useEffect(() => {
    localStorage.setItem("time", time);
  }, [time]);

  useEffect(() => {
    localStorage.setItem("laps", JSON.stringify(laps));
  }, [laps]);

  
  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}:${centiseconds.toString().padStart(2, "0")}`;
  };

  
  const start = () => setIsRunning(true);
  const stop = () => setIsRunning(false);
  const reset = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
    localStorage.removeItem("time");
    localStorage.removeItem("laps");
  };
  const lap = () => setLaps((prev) => [...prev, time]);

  return (
    <>
      <TimerDisplay time={time} formatTime={formatTime} />
      <Controls
        isRunning={isRunning}
        start={start}
        stop={stop}
        reset={reset}
        lap={lap}
      />
      <Laps laps={laps} formatTime={formatTime} />
    </>
  );
}

export default Stopwatch;
