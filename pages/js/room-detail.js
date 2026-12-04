(() => {
  const app = window.Casagar;

  app.renderRoomDetail = (room) => {
    app.root.innerHTML = `
      ${app.renderHeader()}
      <section class="detail-wrap">
        <div class="detail-top">
          <a class="back-link" href="rooms.html"><span class="back-icon">‹</span>Back</a>
        </div>
        <article class="detail-card">
          <div class="detail-main">
            <div class="carousel single-photo" role="img" aria-label="${room.name} room photo"></div>
            <div class="detail-copy">
              <h1>${room.name}</h1>
              <p>${room.description}</p>
            </div>
          </div>
          <aside class="detail-side">
            <ul class="amenity-list">
              ${room.amenities
                .map(
                  (amenity) => `
                    <li><span class="amenity-check" aria-hidden="true">✓</span>${amenity}</li>
                  `,
                )
                .join("")}
            </ul>
            <div class="detail-book">
              <p class="detail-price">PHP ${room.price.toLocaleString()}</p>
              <button class="btn book" id="detailBook">BOOK NOW</button>
            </div>
          </aside>
        </article>
      </section>
    `;

    const carousel = document.querySelector(".carousel");
    carousel.style.backgroundImage = `url('${room.image}')`;
    app.bindNavigation();

    document.querySelector("#detailBook").addEventListener("click", () => {
      window.location.href = `booking.html?room=${room.id}`;
    });
  };
})();
