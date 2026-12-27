
/* =====================================
   PASSWORD UNLOCK
===================================== */

const passwordForm = document.getElementById("password-form");
const passwordInput = document.getElementById("year-password");
const passwordScreen = document.getElementById("password-screen");
const passwordError = document.getElementById("password-error");

passwordForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const enteredPassword = passwordInput.value.trim().toLowerCase();

  if (enteredPassword === "mostester") {
    passwordScreen.style.display = "none";
    passwordInput.value = "";
  } else {
    passwordError.textContent = "Not quite, Jaan. Try once more. ❤️";
    passwordInput.value = "";
    passwordInput.focus();
  }
});

const openButton = document.getElementById("open-year");
const backgroundMusic = document.getElementById("background-music");

openButton.addEventListener("click", async () => {
  try {
    backgroundMusic.volume = 0.45;
    await backgroundMusic.play();
  } catch (error) {
    console.error("Music could not start:", error);
  }

  document.body.classList.add("year-opened");

  document.getElementById("chapter-nav").scrollIntoView({
    behavior: "smooth"
  });
});

/* =====================================
   WEDDING COUNTDOWN
===================================== */

const weddingDate = new Date("2027-01-23T00:00:00+05:30").getTime();

function updateCountdown() {
  const now = Date.now();
  const difference = weddingDate - now;

  const days = document.getElementById("countdown-days");
  const hours = document.getElementById("countdown-hours");
  const minutes = document.getElementById("countdown-minutes");
  const seconds = document.getElementById("countdown-seconds");

  if (difference <= 0) {
    days.textContent = "00";
    hours.textContent = "00";
    minutes.textContent = "00";
    seconds.textContent = "00";
    document.querySelector(".countdown-subtitle").textContent =
      "Today is the day!";
    return;
  }

  days.textContent = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );

  hours.textContent = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  ).toString().padStart(2, "0");

  minutes.textContent = Math.floor(
    (difference / (1000 * 60)) % 60
  ).toString().padStart(2, "0");

  seconds.textContent = Math.floor(
    (difference / 1000) % 60
  ).toString().padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* =====================================
   BACKGROUND MUSIC CONTROL
===================================== */

const musicToggle = document.getElementById("music-toggle");

musicToggle.addEventListener("click", () => {
  backgroundMusic.muted = !backgroundMusic.muted;

  if (backgroundMusic.muted) {
    musicToggle.textContent = "♫ Music Off";
    musicToggle.setAttribute("aria-label", "Unmute background music");
    musicToggle.setAttribute("aria-pressed", "true");
  } else {
    musicToggle.textContent = "♫ Music On";
    musicToggle.setAttribute("aria-label", "Mute background music");
    musicToggle.setAttribute("aria-pressed", "false");
  }
});
