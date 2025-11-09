const html = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const navBar = document.querySelector("nav");
const navLinks = document.querySelector("nav ul");
const sideMenu = document.getElementById("sideMenu");

// eslint-disable-next-line no-unused-vars
function openMenu() {
  sideMenu.style.transform = "translateX(-16rem)";
}

// eslint-disable-next-line no-unused-vars
function closeMenu() {
  sideMenu.style.transform = "translateX(16rem)";
}

// 1️⃣ Apply the saved theme when page loads
if (
  localStorage.theme === "dark" ||
  (!("theme" in localStorage) &&
    window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
  html.classList.add("dark");
  themeIcon.src = "./images/sun.png"; // Show sun icon when in dark mode
} else {
  html.classList.remove("dark");
  themeIcon.src = "./images/moon.png"; // Show moon icon when in light mode
}

// 2️⃣ Toggle theme on button click
themeToggle.addEventListener("click", () => {
  const isDark = html.classList.toggle("dark");
  if (isDark) {
    themeIcon.src = "./images/sun.png"; // change to sun
    localStorage.theme = "dark"; // save dark preference
  } else {
    themeIcon.src = "./images/moon.png"; // change to moon
    localStorage.theme = "light"; // save light preference
  }
});

window.addEventListener("scroll", () => {
  if (scrollY > 0) {
    navBar.classList.add(
      "dark:bg-gray-800/70",
      "bg-white/70",
      "backdrop-blur-md",
      "bg-opacity-50",
      "shadow-sm"
    );
    navLinks.classList.remove(
      "rounded-full",
      "bg-white/60",
      "bg-opacity-50",
      "shadow-sm",
    );
  } else {
    navBar.classList.remove(
      "dark:bg-gray-800/70",
      "bg-white/70",
      "backdrop-blur-md",
      "bg-opacity-50",
      "shadow-sm"
    );
    navLinks.classList.add(
      "rounded-full",
      "bg-white/60",
      "bg-opacity-50",
      "shadow-sm"
    );
  }
});
