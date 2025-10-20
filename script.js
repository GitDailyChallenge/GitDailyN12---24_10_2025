function updateCountdown() {
  // Target: January 1, 00:00 France time (Europe/Paris)
  const nextYear = new Date().getFullYear() + 1;
  const target = new Date(`January 1, ${nextYear} 00:00:00 GMT+0100`);

  // Current time in France timezone
  const now = new Date().toLocaleString("en-US", { timeZone: "Europe/Paris" });
  const nowInParis = new Date(now);

  const diff = target - nowInParis;

  if (diff <= 0) {
    document.getElementById("message").textContent =
      "🎆 Happy New Year France! 🇫🇷";
    document.querySelector(".time-display").style.display = "none";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(
    2,
    "0"
  );
  document.getElementById("seconds").textContent = String(seconds).padStart(
    2,
    "0"
  );
}

setInterval(updateCountdown, 1000);
updateCountdown();
