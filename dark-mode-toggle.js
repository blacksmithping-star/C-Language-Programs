const btn = document.querySelector("#themeToggle");
btn.onclick = () => {
  document.body.classList.toggle("dark");
  btn.textContent = document.body.classList.contains("dark")
    ? "Light Mode"
    : "Dark Mode";
};
