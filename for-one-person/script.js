
document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("task-input");
  const startButton = document.getElementById("start-session");
  const sessionMessage = document.getElementById("session-message");
  const creditPreview = document.getElementById("credit-preview");
  const creditBalance = document.getElementById("credit-balance");
  const timeOptions = document.querySelectorAll('input[name="focus-time"]');

  const overlay = document.getElementById("focus-overlay");
  const focusTask = document.getElementById("focus-task");
  const focusTimer = document.getElementById("focus-timer");
  const focusChicken = document.getElementById("focus-chicken");
  const focusMessage = document.getElementById("focus-message");
  const focusProgress = document.getElementById("focus-progress-fill");
  const pauseButton = document.getElementById("pause-session");
  const exitButton = document.getElementById("exit-session");

  let balance = Number(localStorage.getItem("treatCredits")) || 0;
  let timerInterval = null;
  let secondsRemaining = 0;
  let totalSeconds = 0;
  let sessionRunning = false;
  let sessionPaused = false;
  let sessionMinutes = 0;
  let currentTask = "";

  creditBalance.textContent = balance;

  function updatePreview() {
    const selected = document.querySelector('input[name="focus-time"]:checked');
    const minutes = Number(selected.value);
    const credits = [0, 15, 35, 55, 80][minutes / 15];
    creditPreview.textContent = `${credits} credits`;
  }

  timeOptions.forEach(option => {
    option.addEventListener("change", updatePreview);
  });

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
  }

  function updateFocusScreen() {
    focusTimer.textContent = formatTime(secondsRemaining);

    const progress = ((totalSeconds - secondsRemaining) / totalSeconds) * 100;
    focusProgress.style.width = `${progress}%`;

    if (progress < 25) {
      focusChicken.textContent = "🐔 🥚 🥚 🥚";
      focusMessage.textContent = "Mama Hen is settling in. You've got this.";
    } else if (progress < 50) {
      focusChicken.textContent = "🐔 🥚 🥚 🥚";
      focusMessage.textContent = "A little crack! Keep going.";
    } else if (progress < 75) {
      focusChicken.textContent = "🐔 🥚 🐣 🥚";
      focusMessage.textContent = "Something is hatching. Stay with it.";
    } else if (progress < 100) {
      focusChicken.textContent = "🐔 🐣 🐣 🥚";
      focusMessage.textContent = "Almost there. Your little chicks are arriving.";
    }
  }

  function resetControls() {
    sessionRunning = false;
    sessionPaused = false;
    clearInterval(timerInterval);
    timerInterval = null;

    startButton.disabled = false;
    startButton.textContent = "Start Another Session →";
    taskInput.disabled = false;
    timeOptions.forEach(option => option.disabled = false);
  }

  function finishSession() {
    clearInterval(timerInterval);
    timerInterval = null;

    const credits = [0, 15, 35, 55, 80][sessionMinutes / 15];
    balance += credits;
    localStorage.setItem("treatCredits", balance);
    creditBalance.textContent = balance;

    focusTimer.textContent = "00:00";
    focusChicken.textContent = "🐔 🐣 🐣 🐣";
    focusMessage.textContent = `You did it! You earned ${credits} credits.`;
    focusProgress.style.width = "100%";
    pauseButton.textContent = "Finished!";
    pauseButton.disabled = true;

    sessionMessage.textContent = `Amazing! You earned ${credits} credits for ${currentTask}.`;
    resetControls();
  }

  function startCountdown() {
    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
      if (secondsRemaining > 0) {
        secondsRemaining--;
        updateFocusScreen();
      }

      if (secondsRemaining <= 0) {
        finishSession();
      }
    }, 1000);
  }

  startButton.addEventListener("click", () => {
    if (sessionRunning) return;

    currentTask = taskInput.value.trim();

    if (!currentTask) {
      sessionMessage.textContent = "First, tell us what you're working on!";
      taskInput.focus();
      return;
    }

    const selected = document.querySelector('input[name="focus-time"]:checked');
    sessionMinutes = Number(selected.value);
    totalSeconds = sessionMinutes * 60;
    secondsRemaining = totalSeconds;

    sessionRunning = true;
    sessionPaused = false;

    focusTask.textContent = currentTask;
    overlay.classList.add("active");
    pauseButton.textContent = "Pause";
    pauseButton.disabled = false;

    startButton.disabled = true;
    startButton.textContent = "Session in Progress...";
    taskInput.disabled = true;
    timeOptions.forEach(option => option.disabled = true);

    updateFocusScreen();
    startCountdown();
  });

  pauseButton.addEventListener("click", () => {
    if (!sessionRunning) return;

    if (!sessionPaused) {
      clearInterval(timerInterval);
      timerInterval = null;
      sessionPaused = true;
      pauseButton.textContent = "Resume";
      focusMessage.textContent = "Taking a little breather? Resume when you're ready.";
    } else {
      sessionPaused = false;
      pauseButton.textContent = "Pause";
      startCountdown();
      updateFocusScreen();
    }
  });

  exitButton.addEventListener("click", () => {
    if (!sessionRunning) return;

    clearInterval(timerInterval);
    timerInterval = null;

    overlay.classList.remove("active");
    resetControls();

    focusProgress.style.width = "0%";
    focusChicken.textContent = "🐔 🥚 🥚 🥚";
    focusMessage.textContent = "Mama Hen is keeping you company. Stay focused.";
    sessionMessage.textContent = "Session ended. No credits earned this time.";
  });

  updatePreview();
});
// Make the three formula cards scroll to their sections
const stepCards = document.querySelectorAll(".step-card");

stepCards.forEach((card, index) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();

    const destination = index === 2 ? "rewards" : "goals";
    document.getElementById(destination).scrollIntoView({
      behavior: "smooth"
    });
  });
});