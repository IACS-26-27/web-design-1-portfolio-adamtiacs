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

// Project previews load only when a visitor opens them.
document.querySelectorAll(".project-embed-toggle").forEach((toggle) => {
  const embedId = toggle.getAttribute("aria-controls");
  if (!embedId) {
    throw new Error("A project preview toggle is missing its controlled embed ID.");
  }

  const embed = document.getElementById(embedId);
  const frame = embed?.querySelector("iframe");
  const openActionId = toggle.dataset.openAction;
  const openAction = openActionId ? document.getElementById(openActionId) : null;
  const showLabel = toggle.dataset.showLabel;
  const hideLabel = toggle.dataset.hideLabel;

  if (
    !embed ||
    !frame ||
    !frame.dataset.src ||
    !openAction?.querySelector("a.project-open-button") ||
    !showLabel ||
    !hideLabel
  ) {
    throw new Error(`Project preview toggle "${embedId}" is missing required embed data.`);
  }

  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    const openingEmbed = embed.hidden;
    embed.hidden = !openingEmbed;
    openAction.hidden = !openingEmbed;
    toggle.setAttribute("aria-expanded", String(openingEmbed));
    toggle.textContent = openingEmbed ? hideLabel : showLabel;

    if (openingEmbed && !frame.hasAttribute("src")) {
      frame.src = frame.dataset.src;
    }
  });
});
