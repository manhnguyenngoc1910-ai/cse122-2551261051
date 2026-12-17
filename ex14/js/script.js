document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".luoi-ky-quan .the");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const isActive = card.classList.contains("active");
      cards.forEach((item) => item.classList.remove("active"));
      if (!isActive) {
        card.classList.add("active");
      }
    });
  });
});
