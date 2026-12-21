const buttons = document.querySelectorAll("[data-view]");
for (const button of buttons)
  button.addEventListener("click", () => {
    for (const el of buttons) {
      const selected = el === button;
      el.setAttribute("aria-pressed", String(selected));
      document.getElementById(el.dataset.view).hidden = !selected;
    }
  });
