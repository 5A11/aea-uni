import React, { useState, useEffect, useRef } from "react";
import { ClockIcon } from "@heroicons/react/24/outline";

const CountdownTimer = ({ time, onComplete }) => {
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const timeRef = useRef({
    minutes: 0,
    seconds: 0,
  });

  let interval;

  const updateCountdownTimer = () => {
    let newSeconds = timeRef.current.seconds - 1;

    if (newSeconds < 0) {
      const newMinutes = timeRef.current.minutes - 1;
      newSeconds = 59;

      if (newMinutes < 0) {
        clearInterval(interval);
        if (onComplete) onComplete();
      } else {
        setMinutes(newMinutes);
        setSeconds(newSeconds);
      }
    } else {
      setSeconds(newSeconds);
    }
  };

  useEffect(() => {
    timeRef.current = { minutes, seconds };
  }, [minutes, seconds]);

  useEffect(() => {
    setMinutes(time.minutes);
    setSeconds(time.seconds);
  }, [time]);

  useEffect(() => {
    interval = setInterval(updateCountdownTimer, 1000);
    return () => clearInterval(interval);
  }, [time]);

  return (
    <div className="flex items-center font-medium rounded-full bg-off-brand p-1 pr-2 text-white min-w-[104px] h-8">
      <ClockIcon className="h-24px w-24px mr-1" />
      <span>
        {minutes}min {seconds}s
      </span>
    </div>
  );
};

export default CountdownTimer;
