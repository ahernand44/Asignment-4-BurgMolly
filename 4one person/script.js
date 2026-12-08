
document.addEventListener("DOMContentLoaded", () => {
  // Get the elements from the page
  const taskInput = document.getElementById("task-input");
  const startButton = document.getElementById("start-session");
  const sessionMessage = document.getElementById("session-message");
  const creditPreview = document.getElementById("credit-preview");
  const creditBalance = document.getElementById("credit-balance");
  const timeOptions = document.querySelectorAll('input[name="focus-time"]');

  // Load saved credits
  let balance = Number(localStorage.getItem("treatCredits")) || 0;
  let timerInterval = null;
  let sessionRunning = false;

  // Show the saved balance
  creditBalance.textContent = balance;

  // Update the credit preview when a time is selected
  function updatePreview() {
    const selectedTime = document.querySelector(
      'input[name="focus-time"]:checked'
    );

    const minutes = Number(selectedTime.value);
    creditPreview.textContent = `${minutes} credits`;
  }

  timeOptions.forEach((option) => {
    option.addEventListener("change", updatePreview);
  });

  // Create a timer display
  const timerDisplay = document.createElement("div");
  timerDisplay.id = "timer-display";
  timerDisplay.className = "timer-display";
  timerDisplay.setAttribute("aria-live", "polite");
  sessionMessage.parentNode.insertBefore(timerDisplay, sessionMessage);

  // Format seconds as minutes and seconds
  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  }

  // Start a focus session
  startButton.addEventListener("click", () => {
    if (sessionRunning) {
      return;
    }

    const task = taskInput.value.trim();

    if (!task) {
      sessionMessage.textContent = "First, tell us what you're working on!";
      taskInput.focus();
      return;
    }

    const selectedTime = document.querySelector(
      'input[name="focus-time"]:checked'
    );

    const minutes = Number(selectedTime.value);
    let secondsRemaining = minutes * 60;

    sessionRunning = true;
    startButton.disabled = true;
    startButton.textContent = "Session in Progress...";
    taskInput.disabled = true;

    timeOptions.forEach((option) => {
      option.disabled = true;
    });

    sessionMessage.textContent = `You're working on: ${task}`;
    timerDisplay.textContent = formatTime(secondsRemaining);

    timerInterval = setInterval(() => {
      secondsRemaining--;

      timerDisplay.textContent = formatTime(secondsRemaining);

      if (secondsRemaining <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;

        // Award credits only when the timer finishes
        balance += minutes;
        localStorage.setItem("treatCredits", balance);

        creditBalance.textContent = balance;

        timerDisplay.textContent = "You did it! 🎉";
        sessionMessage.textContent =
          `Amazing! You earned ${minutes} credits for ${task}.`;

        // Reset the session controls
        sessionRunning = false;
        startButton.disabled = false;
        startButton.textContent = "Start Another Session →";
        taskInput.disabled = false;

        timeOptions.forEach((option) => {
          option.disabled = false;
        });
      }
    }, 1000);
  });

  // Set the correct preview when the page loads
  updatePreview();
});
