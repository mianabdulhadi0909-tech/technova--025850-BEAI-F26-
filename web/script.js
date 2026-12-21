document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const feedback = document.getElementById("formFeedback");

  if (!name || !email.includes("@") || !email.includes(".") || message.length < 10) {
    feedback.style.color = "red";
    feedback.textContent = "Error: Enter a name, valid email (@ and .), and message (10+ chars).";
  } else {
    feedback.style.color = "green";
    feedback.textContent = "Success! Your message has been received.";
  }
});
