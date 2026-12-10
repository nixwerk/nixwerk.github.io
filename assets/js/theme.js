const themeToggle = document.querySelector(".theme-toggle");
const sunIcon = themeToggle.querySelector(".theme-icon-sun");
const moonIcon = themeToggle.querySelector(".theme-icon-moon");

function updateThemeToggle() {
  const isDark = document.documentElement.dataset.theme === "dark";
  const nextTheme = isDark ? "light" : "dark";
  const label = `Switch to ${nextTheme} mode`;

  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", label);
  themeToggle.title = label;
  sunIcon.hidden = !isDark;
  moonIcon.hidden = isDark;
}

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;

  try {
    localStorage.setItem("theme", nextTheme);
  } catch (error) {
    // The theme still works for this page when storage is unavailable.
  }

  updateThemeToggle();
});

updateThemeToggle();
