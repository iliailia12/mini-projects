const buttons = document.querySelectorAll(".faq-btn");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const isExpanded = btn.classList.contains("expanded");
    buttons.forEach((b) => b.classList.remove("expanded"));
    if (!isExpanded) {
      btn.classList.add("expanded");
    }
  });
});
