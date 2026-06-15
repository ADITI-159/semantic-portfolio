// Portfolio Website JavaScript

console.log("Portfolio website loaded successfully!");
// Get the Dark Mode button
const toggleButton = document.getElementById("theme-toggle");

// Add click event to the button
toggleButton.addEventListener("click", () => {

    // Toggle dark mode class on the body
    document.body.classList.toggle("dark-mode");

});