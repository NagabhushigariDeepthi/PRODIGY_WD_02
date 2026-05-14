let hours = 0;
let minutes = 0;
let seconds = 0;

let timer = null;
let isRunning = false;

let lapCount = 1;

/* Update Display */

function updateDisplay(){

  document.getElementById("hours").innerText =
    hours < 10 ? "0" + hours : hours;

  document.getElementById("minutes").innerText =
    minutes < 10 ? "0" + minutes : minutes;

  document.getElementById("seconds").innerText =
    seconds < 10 ? "0" + seconds : seconds;
}

/* Stopwatch Logic */

function stopwatch(){

  seconds++;

  if(seconds === 60){
    seconds = 0;
    minutes++;
  }

  if(minutes === 60){
    minutes = 0;
    hours++;
  }

  updateDisplay();
}

/* Start / Pause Toggle */

function toggleStopwatch(){

  const button = document.getElementById("startPauseBtn");

  if(!isRunning){

    timer = setInterval(stopwatch,1000);

    isRunning = true;

    button.innerText = "Pause";

    button.style.background =
      "linear-gradient(135deg,#f59e0b,#f97316)";

  }else{

    clearInterval(timer);

    isRunning = false;

    button.innerText = "Start";

    button.style.background =
      "linear-gradient(135deg,#00b894,#00cec9)";
  }
}

/* Reset Stopwatch */

function resetStopwatch(){

  clearInterval(timer);

  timer = null;

  isRunning = false;

  hours = 0;
  minutes = 0;
  seconds = 0;

  lapCount = 1;

  updateDisplay();

  document.getElementById("laps").innerHTML = "";

  const button = document.getElementById("startPauseBtn");

  button.innerText = "Start";

  button.style.background =
    "linear-gradient(135deg,#00b894,#00cec9)";
}

/* Record Lap */

function recordLap(){

  if(hours === 0 && minutes === 0 && seconds === 0){
    return;
  }

  const lapTime =
    `${hours < 10 ? "0"+hours : hours} :
     ${minutes < 10 ? "0"+minutes : minutes} :
     ${seconds < 10 ? "0"+seconds : seconds}`;

  const lapItem = document.createElement("div");

  lapItem.classList.add("lap-item");

  lapItem.innerHTML = `
    <span>Lap ${lapCount}</span>
    <span>${lapTime}</span>
  `;

  document.getElementById("laps").appendChild(lapItem);

  lapCount++;
}