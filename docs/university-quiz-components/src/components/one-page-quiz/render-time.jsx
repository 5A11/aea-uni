import React from "react";

const renderTime = ({ remainingTime }) => {
  if (remainingTime === 0) {
    return <div className="timer">Too late...</div>;
  }

  return (
    <div className="text-center">
      <div className="text-lg">Remaining</div>
      <div className="text-lg">{remainingTime}</div>
      <div className="text-lg">seconds</div>
    </div>
  );
};

export default renderTime;
