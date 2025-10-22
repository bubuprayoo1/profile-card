// ===== EL-FIDECH ELECTRICAL SCRIPT =====

// Function to update current time in milliseconds
function updateTime() {
  const timeElement = document.getElementById("time");
  if (timeElement) {
    timeElement.textContent = Date.now();
  }
}

// Update time on load and every second
setInterval(updateTime, 1000);
updateTime();

// Smooth scroll effect for navigation (optional, accessible)
document.querySelectorAll("a[href^='#']").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Accessibility improvement: focus outline visible on keyboard use
let mouseNavigation = false;
document.addEventListener("mousedown", () => mouseNavigation = true);
document.addEventListener("keydown", () => mouseNavigation = false);
document.addEventListener("focusin", e => {
  if (!mouseNavigation) e.target.classList.add("keyboard-focus");
});
document.addEventListener("focusout", e => {
  e.target.classList.remove("keyboard-focus");
});
