(() => {
  const closeAll = except => {
    document.querySelectorAll(".nav-dropdown.open").forEach(dropdown => {
      if (dropdown === except) return;
      dropdown.classList.remove("open");
      const button = dropdown.querySelector(".nav-caret-btn");
      if (button) button.setAttribute("aria-expanded", "false");
    });
  };

  document.querySelectorAll(".nav-dropdown").forEach(dropdown => {
    const button = dropdown.querySelector(".nav-caret-btn");
    if (!button) return;
    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      const willOpen = !dropdown.classList.contains("open");
      closeAll(dropdown);
      dropdown.classList.toggle("open", willOpen);
      button.setAttribute("aria-expanded", String(willOpen));
      if (!willOpen) button.blur();
    });
  });

  document.addEventListener("click", event => {
    if (!event.target.closest(".nav-dropdown")) closeAll();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeAll();
  });
})();
