// When you add a portfolio interaction, write a short comment explaining
// what a visitor does and what changes on the page.

// The Back link uses browser history when opened from Projects to restore its scroll position.
const projectBackButton = document.querySelector(".project-back-button");

if (projectBackButton && document.referrer) {
  const referrerUrl = new URL(document.referrer);
  const projectsUrl = new URL(projectBackButton.href);

  if (
    referrerUrl.origin === window.location.origin &&
    referrerUrl.pathname === projectsUrl.pathname &&
    window.history.length > 1
  ) {
    projectBackButton.addEventListener("click", (event) => {
      event.preventDefault();
      window.history.back();
    });
  }
}

// The game toggle loads the embed only when the visitor opens it.
const gameToggleButton = document.querySelector(".project-game-toggle");
const gameEmbed = document.querySelector("#project-game");
const gameFrame = gameEmbed?.querySelector("iframe");

if (gameToggleButton && gameEmbed && gameFrame) {
  gameToggleButton.hidden = false;

  gameToggleButton.addEventListener("click", () => {
    const openingGame = gameEmbed.hidden;
    gameEmbed.hidden = !openingGame;
    gameToggleButton.setAttribute("aria-expanded", String(openingGame));
    gameToggleButton.textContent = openingGame ? "Hide game" : "Show game";

    if (openingGame && !gameFrame.hasAttribute("src")) {
      gameFrame.src = gameFrame.dataset.src;
    }
  });
}
