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
