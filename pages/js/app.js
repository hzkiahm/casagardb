(() => {
  const app = window.Casagar;
  const currentPage = window.location.pathname.split("/").pop() || "login.html";
  const selectedRoom = app.rooms.find((room) => `${room.id}.html` === currentPage);

  if (selectedRoom) {
    app.renderRoomDetail(selectedRoom);
    return;
  }

  if (currentPage === "booking.html") {
    const requestedRoom = new URLSearchParams(window.location.search).get("room");
    const bookingRoom = app.rooms.find((room) => room.id === requestedRoom);

    if (bookingRoom) {
      app.renderBooking(bookingRoom);
    } else {
      window.location.replace("rooms.html");
    }
    return;
  }

  const routes = {
    "login.html": () => app.renderAuth(),
    "signup.html": () => app.renderAuth(true),
    "rooms.html": () => app.renderRooms(),
    "profile.html": () => app.renderProfile(),
  };

  (routes[currentPage] || routes["login.html"])();
})();
