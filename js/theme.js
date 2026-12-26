
const themeKey = "theme-preference";

const getThemePref = () => {
  const saved = localStorage.getItem(themeKey);

  if (saved) {
    return saved;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const setTheme = () => {
  const body = document.body;

  if (!body || body.classList.contains("home")) {
    return;
  }

  const theme = getThemePref();
  body.classList.toggle("theme-dark", theme === "dark");
  body.classList.toggle("theme-light", theme !== "dark");

  document
    .querySelector("#switch-to-light")
    ?.classList.toggle("current-theme", theme !== "dark");

  document
    .querySelector("#switch-to-dark")
    ?.classList.toggle("current-theme", theme === "dark");

  const menu = document.querySelector("#floating-menu");

  if (menu) {
    menu.title = theme === "dark"
      ? "Switch to light theme"
      : "Switch to dark theme";
  }
};

const saveThemeSelection = (theme) => {
  localStorage.setItem(themeKey, theme);
  setTheme();
};

const flipTheme = () => {
  saveThemeSelection(
    getThemePref() === "dark" ? "light" : "dark"
  );
};

document.addEventListener("DOMContentLoaded", () => {
  setTheme();

  const menu = document.querySelector("#floating-menu");

  if (menu) {
    menu.addEventListener("click", flipTheme);
  }
});

