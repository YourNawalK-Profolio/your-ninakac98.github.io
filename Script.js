// Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }
});

// Newsletter Form
const form = document.getElementById("newsletterForm");
const message = document.getElementById("message");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;

    message.textContent =
        `Thanks for subscribing, ${email}!`;

    message.style.color = "green";

    form.reset();
});
