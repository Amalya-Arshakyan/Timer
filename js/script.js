const timer = document.getElementById("timer");
const startbtn = document.getElementById("start");
const stopbtn = document.getElementById("stop");
const resetbtn = document.getElementById("reset");

let hour = 0;
let minute = 0;
let second = 0;
let interval = null;

function setTime(hour, min, sec) {
  hour = String(hour).padStart(2, "0");
  min = String(min).padStart(2, "0");
  sec = String(sec).padStart(2, "0");
  timer.textContent = `${hour} : ${min} : ${sec}`;
}
setTime(hour, minute, second);

startbtn.addEventListener("click", () => {
  interval = setInterval(() => {
    if (second < 60) second++;
    else if (second == 60 && minute < 60) {
      second = 0;
      minute++;
    } else if (minute == 60) {
      minute = 0;
      hour++;
    }
    setTime(hour, minute, second);
  }, 1000);
});

stopbtn.addEventListener("click", () => {
  clearInterval(interval);
});

resetbtn.addEventListener("click", () => {
  hour = 0;
  second = 0;
  minute = 0;
  clearInterval(interval);
  setTime(hour, minute, second);
});
