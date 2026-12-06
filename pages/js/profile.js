(() => {
  const app = window.Casagar;

  app.renderProfile = async () => {
    const user = app.getUser();
    if (!user) {
      app.renderAuth();
      return;
    }

    const accounts = JSON.parse(localStorage.getItem("casagarAccounts") || "[]");
    const account = accounts.find((entry) => entry.email === user.email);

    let profileData = user;
    let bookings = [];

    try {
      const response = await fetch(
        `http://localhost:3000/profile/${encodeURIComponent(user.email)}`
      );
      if (response.ok) {
        const data = await response.json();
        if (data.profile) {
          profileData = { ...user, ...data.profile };
          localStorage.setItem("casagarUser", JSON.stringify(profileData));
        }
        bookings = data.reservations || [];
      }
    } catch (error) {
      console.error("Failed to fetch profile from MongoDB:", error);
      bookings = app
        .getBookings()
        .filter((booking) => booking.email === user.email || !booking.email)
        .sort((a, b) => b.id - a.id);
    }

    const password = profileData.password || account?.password || "";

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
                  <input id="profileName" name="name" value="${app.escapeHtml(profileData.name || "")}" disabled required>
                </div>
                <div class="profile-field">
                  <label for="profileAddress">Address</label>
                  <input id="profileAddress" name="address" value="${app.escapeHtml(profileData.address || "")}" placeholder="Add your address" disabled>
                </div>
                <div class="profile-field">
                  <label for="profileEmail">Email</label>
                  <input id="profileEmail" value="${app.escapeHtml(profileData.email)}" disabled>
                </div>
                <div class="profile-field">
                  <label for="profilePhone">Contact Number</label>
                  <input id="profilePhone" name="phone" type="tel" value="${app.escapeHtml(profileData.phone || "")}" placeholder="Add your contact number" disabled>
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
    app.bindProfileForm(profileData);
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

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const updatedPayload = {
        email: user.email,
        name: form.elements.name.value.trim(),
        address: form.elements.address.value.trim(),
        phone: form.elements.phone.value.trim(),
        password: form.elements.password.value,
      };

      try {
        const response = await fetch("http://localhost:3000/profile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedPayload),
        });

        if (!response.ok) throw new Error("Failed to save profile to database");

        const savedCustomer = await response.json();

        const updatedUser = {
          ...app.getUser(),
          ...savedCustomer,
        };
        localStorage.setItem("casagarUser", JSON.stringify(updatedUser));

        const savedAccounts = JSON.parse(localStorage.getItem("casagarAccounts") || "[]");
        const savedAccount = savedAccounts.find((entry) => entry.email === user.email);
        if (savedAccount) {
          savedAccount.name = updatedUser.name;
          savedAccount.address = updatedUser.address;
          savedAccount.phone = updatedUser.phone;
          if (updatedPayload.password) savedAccount.password = updatedPayload.password;
          localStorage.setItem("casagarAccounts", JSON.stringify(savedAccounts));
        }

        app.notify("Profile updated.");
        app.renderProfile();
      } catch (error) {
        console.error(error);
        alert("Failed to update profile in database.");
      }
    });
  };
})();