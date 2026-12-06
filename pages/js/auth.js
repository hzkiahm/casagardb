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

app.createAccount = async ({ name, phone, email, password, confirm }) => {
    if (password !== confirm) {
      app.notify("Passwords do not match.");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, password }),
      });

      const data = await response.json();
      if (!response.ok) {
        app.notify(data.error || "Failed to create account.");
        return;
      }

      localStorage.setItem("casagarUser", JSON.stringify(data));
      window.location.href = "rooms.html";
    } catch (error) {
      console.error(error);
      app.notify("Cannot connect to server. Make sure server.js is running.");
    }
  };

  app.logIn = async (email, password) => {
    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (!response.ok) {
        app.notify(data.error || "Email or password is incorrect.");
        return;
      }

      localStorage.setItem("casagarUser", JSON.stringify(data));
      window.location.href = "rooms.html";
    } catch (error) {
      console.error(error);
      app.notify("Cannot connect to server. Make sure server.js is running.");
    }
  };
})();