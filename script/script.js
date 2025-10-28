const modeIcon = document.getElementById("mode-icon");

modeIcon.addEventListener("click", () => {
  const form = document.getElementById("corpo");
  if (modeIcon.classList.contains("fa-sun")) {
    modeIcon.classList.remove("fa-sun");
    modeIcon.classList.add("fa-moon");
    form.classList.add("light");
  } else {
    modeIcon.classList.remove("fa-moon");
    modeIcon.classList.add("fa-sun");
    form.classList.remove("light");
  }
});
