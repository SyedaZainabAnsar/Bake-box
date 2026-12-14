
import { useState, useEffect } from "react";

function BakeTimer() {

  const [secondsLeft, setSecondsLeft] = useState(10);
  const [running, setRunning] = useState(false);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const time = `${mins}:${secs < 10 ? "0" : ""}${secs}`;

  useEffect(() => {
    if (running === false) {
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft(s => s - 1);
    }, 1000);

    return () => clearInterval(timer);

  }, [running]);

  useEffect(() => {
    if (secondsLeft === 0) {
      setRunning(false);
    }
  }, [secondsLeft]);

  return (
    <div>
      <h2>{time}</h2>

      <button
        onClick={() => setRunning(!running)}
        disabled={secondsLeft === 0}
      >
        {running ? "Pause" : "Start"}
      </button>

      {secondsLeft === 0 && <p>Ding! Your bake is ready.</p>}

      <button onClick={() => {
        setRunning(false);
        setSecondsLeft(10);
      }}>
        Reset
      </button>

      <button onClick={() => setSecondsLeft(s => s + 10)}>
        +10 s
      </button>
    </div>
  );
}

export default BakeTimer;

