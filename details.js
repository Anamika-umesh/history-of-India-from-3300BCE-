

/* document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".read-more-btn");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const currentCard = button.closest(".card-box");
      const currentDots = currentCard.querySelector(".dots");
      const currentMoreText = currentCard.querySelector(".more-text");

      const isCurrentlyExpanded = currentMoreText.style.display === "inline";

      // First, collapse ALL cards
      buttons.forEach(btn => {
        const card = btn.closest(".card-box");
        const dots = card.querySelector(".dots");
        const moreText = card.querySelector(".more-text");

        moreText.style.display = "none";
        dots.style.display = "inline";
        btn.textContent = "Read More";
      });

      // Then toggle the clicked one (if not already expanded)
      if (!isCurrentlyExpanded) {
        currentMoreText.style.display = "inline";
        currentDots.style.display = "none";
        button.textContent = "Read Less";

        currentCard.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}); */
document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".read-more-btn");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const currentCard = button.closest(".card-box");
      const currentDots = currentCard.querySelector(".dots");
      const currentMoreText = currentCard.querySelector(".more-text");

      const isCurrentlyExpanded = currentMoreText.style.display === "inline";

      // Collapse ALL other cards first
      document.querySelectorAll(".card-box").forEach(card => {
        const dots = card.querySelector(".dots");
        const moreText = card.querySelector(".more-text");
        const btn = card.querySelector(".read-more-btn");

        moreText.style.display = "none";
        dots.style.display = "inline";
        btn.textContent = "Read More";
      });

      // Expand only this card if it wasn't already expanded
      if (!isCurrentlyExpanded) {
        currentMoreText.style.display = "inline";
        currentDots.style.display = "none";
        button.textContent = "Read Less";

        currentCard.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});