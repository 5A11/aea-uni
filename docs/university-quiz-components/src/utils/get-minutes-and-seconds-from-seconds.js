// Define a function that takes a number of seconds
// and returns an object with the minutes and seconds
function getMinutesAndSecondsFromSeconds(seconds) {
  // Calculate the number of minutes by dividing the number of seconds by 60
  // and rounding down using Math.floor()
  const minutes = Math.floor(seconds / 60);

  // Calculate the number of remaining seconds by using the modulo operator (%)
  // which returns the remainder after the minutes have been subtracted
  const remainingSeconds = seconds % 60;

  // Return an object with the minutes and seconds
  return {
    minutes: minutes,
    seconds: remainingSeconds,
  };
}

export default getMinutesAndSecondsFromSeconds;
