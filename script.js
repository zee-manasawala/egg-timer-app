const buttons = document.querySelectorAll(".buttons button");
const timerDisplay = document.getElementById("timer");
const egg = document.getElementById("egg");
const status = document.getElementById("status");
const stopResetBtn = document.getElementById("stopReset");
const ding = document.getElementById("ding");

let interval = null;
let remainingTime = 0;

function stopAndReset() {
  if (interval !== null) {
    clearInterval(interval);
    interval = null;
  }
  remainingTime = 0;
  timerDisplay.textContent = "00:00";
  status.textContent = "";
  egg.classList.remove("animate", "cracked");
  stopResetBtn.hidden = true;
  buttons.forEach(btn => btn.disabled = false);
}

function startTimer(seconds) {
  stopAndReset();
  
  remainingTime = seconds;
  updateDisplay();
  egg.classList.remove("cracked");
  egg.classList.add("animate");
  stopResetBtn.hidden = false;

  buttons.forEach(btn => btn.disabled = true);

  interval = setInterval(() => {
    remainingTime--;
    updateDisplay();

    if (remainingTime <= 0) {
      clearInterval(interval);
      interval = null;
      egg.classList.remove("animate");
      egg.classList.add("cracked");
      ding.play();
      status.textContent = "Your egg is ready 🍳";
    }
  }, 1000);
}

function updateDisplay() {
  const minutes = Math.floor(remainingTime / 60);
  const seconds = remainingTime % 60;
  timerDisplay.textContent =
    `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    startTimer(Number(button.dataset.time));
  });
});

const easterEggMessages = [
  "Another egg? Mr. Humpty Dumpty approves.",
  "Reset complete. Confidence level: eggcellent.",
  "Still no need to call your mum.",
  "Okay, but this one's going to be perfect.",
  "Once more unto the boil."
];

function getRandomEasterEggMessage() {
  const randomIndex = Math.floor(Math.random() * easterEggMessages.length);
  return easterEggMessages[randomIndex];
}

stopResetBtn.addEventListener("click", () => {
  stopAndReset();
  status.textContent = getRandomEasterEggMessage();
});
