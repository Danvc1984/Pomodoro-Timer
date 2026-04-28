import React, { useState, useEffect, useRef } from 'react';
import styles from './pomodoro.module.css';

const MODES = {
  work:  { label: 'Work',        minutes: 25, className: styles.modeWork  },
  short: { label: 'Short Break', minutes: 5,  className: styles.modeShort },
  long:  { label: 'Long Break',  minutes: 15, className: styles.modeLong  },
};

const Pomodoro = () => {
  const [mode, setMode] = useState('work');
  const [timeLeft, setTimeLeft] = useState(MODES.work.minutes * 60);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef(null);

  // Switch modes
  const switchMode = (newMode) => {
    setIsActive(false);
    setMode(newMode);
    setTimeLeft(MODES[newMode].minutes * 60);
  };

  // Toggle Start/Pause
  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  // Reset Timer
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(MODES[mode].minutes * 60);
  };

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      clearInterval(timerRef.current);
      setIsActive(false);
      alert("Time's up!");
    }

    return () => clearInterval(timerRef.current);
  }, [isActive, timeLeft]);

  // Format time (MM:SS)
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`${styles.container} ${MODES[mode].className}`}>
      <div className={styles.card}>
        <div className={styles.modeButtons}>
          {Object.keys(MODES).map((m) => (
            <button
              key={m}
              className={`${styles.modeBtn} ${mode === m ? styles.activeMode : ''}`}
              onClick={() => switchMode(m)}
            >
              {MODES[m].label}
            </button>
          ))}
        </div>

        <h1 className={styles.timerDisplay}>{formatTime(timeLeft)}</h1>

        <div className={styles.controls}>
          <button className={styles.mainBtn} onClick={toggleTimer}>
            {isActive ? 'PAUSE' : 'START'}
          </button>
          {isActive || timeLeft !== MODES[mode].minutes * 60 ? (
             <button className={styles.resetBtn} onClick={resetTimer}>
               RESET
             </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default Pomodoro;