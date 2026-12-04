(() => {
  const app = window.Casagar;

  app.renderProfile = () => {
    const user = app.getUser();
    if (!user) {
      app.renderAuth();
      return;
    }

    const accounts = JSON.parse(localStorage.getItem("casagarAccounts") || "[]");
    const account = accounts.find((entry) => entry.email === user.email);
    const password = account?.password || "";
    const bookings = app
      .getBookings()
      .filter((booking) => booking.email === user.email || !booking.email)
      .sort((a, b) => b.id - a.id);

    const transactions = bookings.length
      ? bookings.map((booking) => app.renderTransaction(booking)).join("")
      : `
          <article class="transaction-card transaction-empty">
            <span class="empty-check">✓</span>
            <strong>No reservations yet</strong>
            <p>Your confirmed room bookings will appear here.</p>
          </article>
        `;

    app.root.innerHTML = `
      ${app.renderHeader()}
      <section class="profile-page">
        <div class="profile-layout">
          <div class="profile-top">
            <a class="back-link" href="rooms.html"><span class="back-icon">‹</span>Back</a>
          </div>
          <div class="profile-card">
            <section class="transactions-panel">
              <h1>Transaction/s</h1>
              <div class="profile-transactions">${transactions}</div>
            </section>
            <section class="personal-panel">
              <h1>Personal Details</h1>
              <form id="profileForm" class="profile-form">
                <div class="profile-field">
                  <label for="profileName">Fullname</label>
                  <input id="profileName" name="name" value="${app.escapeHtml(user.name)}" disabled required>
                </div>
                <div class="profile-field">
                  <label for="profileAddress">Address</label>
                  <input id="profileAddress" name="address" value="${app.escapeHtml(user.address || "")}" placeholder="Add your address" disabled>
                </div>
                <div class="profile-field">
                  <label for="profileEmail">Email</label>
                  <input id="profileEmail" value="${app.escapeHtml(user.email)}" disabled>
                </div>
                <div class="profile-field">
                  <label for="profilePhone">Contact Number</label>
                  <input id="profilePhone" name="phone" type="tel" value="${app.escapeHtml(user.phone || "")}" placeholder="Add your contact number" disabled>
                </div>
                <div class="profile-field">
                  <label for="profilePassword">Password</label>
                  <input id="profilePassword" name="password" type="password" value="${app.escapeHtml(password)}" placeholder="Enter a new password to change" minlength="6" disabled autocomplete="new-password">
                </div>
                <div class="profile-actions">
                  <button class="btn" type="button" id="editProfile">Edit</button>
                  <button class="btn" type="submit" id="saveProfile" hidden>Save</button>
                  <button class="btn logout" type="button" data-view="logout">Logout</button>
                </div>
              </form>
            </section>
          </div>
        </div>
      </section>
    `;

    app.bindNavigation();
    app.bindProfileForm(user);
  };

  app.renderTransaction = (booking) => `
    <article class="transaction-card">
      <div class="transaction-heading">
        <strong>${app.escapeHtml(booking.room)}</strong>
        <span class="status">${app.escapeHtml(booking.status || "Confirmed")}</span>
      </div>
      <p>${app.escapeHtml(booking.checkin)} → ${app.escapeHtml(booking.checkout)}</p>
      <div class="transaction-total">
        <span>${booking.guests ? `${booking.guests} guest${booking.guests > 1 ? "s" : ""}` : "Reservation total"}</span>
        <strong>PHP ${Number(booking.price || 0).toLocaleString()}</strong>
      </div>
    </article>
  `;

  app.bindProfileForm = (user) => {
    const form = document.querySelector("#profileForm");
    const editButton = document.querySelector("#editProfile");
    const saveButton = document.querySelector("#saveProfile");

    editButton.addEventListener("click", () => {
      form.querySelectorAll("input").forEach((input) => {
        if (input.id !== "profileEmail") input.disabled = false;
      });
      editButton.hidden = true;
      saveButton.hidden = false;
      document.querySelector("#profileName").focus();
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const updatedUser = {
        ...app.getUser(),
        name: form.elements.name.value.trim(),
        address: form.elements.address.value.trim(),
        phone: form.elements.phone.value.trim(),
      };

      localStorage.setItem("casagarUser", JSON.stringify(updatedUser));

      const savedAccounts = JSON.parse(localStorage.getItem("casagarAccounts") || "[]");
      const savedAccount = savedAccounts.find((entry) => entry.email === user.email);
      if (savedAccount) {
        savedAccount.name = updatedUser.name;
        savedAccount.address = updatedUser.address;
        savedAccount.phone = updatedUser.phone;

        const newPassword = form.elements.password.value;
        if (newPassword) savedAccount.password = newPassword;

        localStorage.setItem("casagarAccounts", JSON.stringify(savedAccounts));
      }

      app.notify("Profile updated.");
      app.renderProfile();
    });
  };
})();
