const starter = document.getElementById("starter");
const reset = document.getElementById("reset")
const stopp = document.getElementById("stopp")
const com = document.getElementById("com");

let startTime = 0;
let finishTime = 0;
let interval = null; 
let timeElapsed = 0;

function showTime(){
    const now = performance.now();
    const totalSeconds = (-startTime + now + timeElapsed) / 1000;

    const minutes = Math.floor(totalSeconds / 60);
    const seconds = (totalSeconds % 60).toFixed(2);

    if (minutes > 0) {
        com.textContent = `${minutes}:${seconds}`;
    } else {
        com.textContent = `${seconds}`;
    }
}
function kill(){
    com.textContent = "0.00";
}
function stopTime(){
    com.textContent = finishTime
}
starter.addEventListener("click", () => {
    if (interval !== null) return;
    startTime = performance.now()
    interval = setInterval(showTime,10);
});
stopp.addEventListener("click", () => {
    if (interval === null) return; 

    clearInterval(interval);
    interval = null;
    timeElapsed += performance.now() - startTime;
});
reset.addEventListener("click", () => {
    clearInterval(interval)
    timeElapsed = 0
    interval = null;
    kill()
});