(() => {
  const app = window.Casagar;

  app.root = document.querySelector("#app");

  app.getUser = () =>
    JSON.parse(localStorage.getItem("casagarUser") || "null");

  app.getBookings = () =>
    JSON.parse(localStorage.getItem("casagarBookings") || "[]");

  app.escapeHtml = (value) =>
    String(value || "").replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };
      return entities[character];
    });

  app.notify = (message) => {
    const toast = document.querySelector("#toast");
    toast.textContent = message;
    toast.classList.add("show");

    window.clearTimeout(app.toastTimer);
    app.toastTimer = window.setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  };

  app.renderHeader = () => {
    const user = app.getUser();
    const homeLink = user ? "rooms.html" : "login.html";

    return `
      <header class="topbar">
        <a class="top-brand" href="${homeLink}" aria-label="Casagar home">CASA GAR</a>
        <nav class="top-actions">
          <a class="nav-btn" href="profile.html">My Profile</a>
        </nav>
      </header>
    `;
  };

  app.bindNavigation = () => {
    document.querySelectorAll('[data-view="logout"]').forEach((button) => {
      button.addEventListener("click", () => {
        localStorage.removeItem("casagarUser");
        window.location.href = "login.html";
      });
    });
  };
})();
