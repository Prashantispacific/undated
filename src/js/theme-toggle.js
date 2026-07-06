(function () {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") || "light";
  }

  function updateLabel() {
    const theme = currentTheme();
    btn.textContent = theme === "dark" ? "Light" : "Dark";
    btn.setAttribute("aria-pressed", String(theme === "dark"));
  }

  btn.addEventListener("click", function () {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* localStorage unavailable — theme just won't persist */
    }
    updateLabel();
  });

  updateLabel();
})();
