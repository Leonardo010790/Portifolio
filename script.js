const cards = document.querySelectorAll(".card, .project-card, .timeline-card");

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-8px)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0px)";
  });
});

console.log("Portfólio Leonardo Barbosa carregado com sucesso!");
