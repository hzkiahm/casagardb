(() => {
  const app = window.Casagar;

  app.renderRooms = () => {
    if (!app.getUser()) {
      window.location.replace("login.html");
      return;
    }

    app.root.innerHTML = `
      ${app.renderHeader()}
      <section class="page">
        <div class="rooms">
          ${app.rooms
            .map(
              (room) => `
                <article class="room-card" data-room="${room.id}" tabindex="0" role="link" aria-label="View ${room.name} room details">
                  <div class="room-photo" style="background-image:linear-gradient(0deg,#171b1399,transparent 40%),url('${room.image}')">
                    <button class="card-book" data-detail="${room.id}">BOOK NOW</button>
                  </div>
                  <div class="room-info">
                    <div class="room-title-row">
                      <h2 class="room-title">${room.name}</h2>
                      <div class="room-price">PHP ${room.price.toLocaleString()}</div>
                    </div>
                    <p>${room.description}</p>
                  </div>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>
    `;

    app.bindNavigation();
    document.querySelectorAll("[data-room]").forEach((card) => {
      const openRoom = () => {
        window.location.href = `${card.dataset.room}.html`;
      };

      card.addEventListener("click", (event) => {
        if (!event.target.closest("button")) openRoom();
      });
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openRoom();
        }
      });
    });

    document.querySelectorAll("[data-detail]").forEach((button) => {
      button.addEventListener("click", () => {
        window.location.href = `${button.dataset.detail}.html`;
      });
    });
  };
})();
