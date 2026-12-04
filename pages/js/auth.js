(() => {
  const app = window.Casagar;

  app.renderAuth = (isSignUp = false) => {
    const nameField = isSignUp
      ? `
          <div class="field">
            <label for="name">Full name</label>
            <input id="name" name="name" autocomplete="name" required>
          </div>
          <div class="field">
            <label for="phone">Contact Number</label>
            <input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="09XX XXX XXXX" required>
          </div>
        `
      : "";

    const confirmField = isSignUp
      ? `
          <div class="field">
            <label for="confirm">Confirm password</label>
            <input id="confirm" name="confirm" type="password" minlength="6" autocomplete="new-password" required>
          </div>
        `
      : "";

    app.root.innerHTML = `
      <section class="auth">
        <div class="auth-card">
          <h1 class="brand">CASAGAR</h1>
          <p class="auth-sub">${isSignUp ? "Create an account and find your next stay." : "A good stay starts here."}</p>
          <form id="authForm">
            ${nameField}
            <div class="field">
              <label for="email">Email</label>
              <input id="email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>
            </div>
            <div class="field">
              <label for="password">Password</label>
              <input id="password" name="password" type="password" minlength="6" autocomplete="${isSignUp ? "new-password" : "current-password"}" placeholder="At least 6 characters" required>
            </div>
            ${confirmField}
            <button class="btn full" type="submit">${isSignUp ? "Create account" : "Log in"}</button>
          </form>
          <p class="auth-foot">
            ${isSignUp ? "Already have an account?" : "New to Casagar?"}
            <a class="text-btn" href="${isSignUp ? "login.html" : "signup.html"}">${isSignUp ? "Log in" : "Sign up"}</a>
          </p>
        </div>
      </section>
    `;

    document.querySelector("#authForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const email = formData.get("email").trim().toLowerCase();
      const password = formData.get("password");

      if (isSignUp) {
        app.createAccount({
          name: formData.get("name").trim(),
          phone: formData.get("phone").trim(),
          email,
          password,
          confirm: formData.get("confirm"),
        });
        return;
      }

      app.logIn(email, password);
    });
  };

  app.createAccount = ({ name, phone, email, password, confirm }) => {
    if (password !== confirm) {
      app.notify("Passwords do not match.");
      return;
    }

    const accounts = JSON.parse(localStorage.getItem("casagarAccounts") || "[]");
    if (accounts.some((account) => account.email === email)) {
      app.notify("An account with this email already exists.");
      return;
    }

    const account = { name, phone, email, password };
    accounts.push(account);
    localStorage.setItem("casagarAccounts", JSON.stringify(accounts));
    localStorage.setItem(
      "casagarUser",
      JSON.stringify({ name, phone, email }),
    );
    window.location.href = "rooms.html";
  };

  app.logIn = (email, password) => {
    const accounts = JSON.parse(localStorage.getItem("casagarAccounts") || "[]");
    const account = accounts.find(
      (entry) => entry.email === email && entry.password === password,
    );

    if (!account) {
      app.notify("Email or password is incorrect. Create an account to get started.");
      return;
    }

    localStorage.setItem(
      "casagarUser",
      JSON.stringify({
        name: account.name,
        phone: account.phone || "",
        address: account.address || "",
        email: account.email,
      }),
    );
    window.location.href = "rooms.html";
  };
})();
