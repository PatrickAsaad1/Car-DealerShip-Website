function getApiBaseUrl() {
  const { protocol, hostname, port, origin } = window.location;
  const isLocalHost =
    hostname === "localhost" || hostname === "127.0.0.1" || hostname === "";

  // When running via Live Server (e.g. :5500) or file://, point to the Express backend on :5000
  if (isLocalHost && port !== "5000") {
    return "http://localhost:5000";
  }

  if (protocol === "http:" || protocol === "https:") {
    return origin;
  }

  return "http://localhost:5000";
}

function setActionMessage(message, color) {
  const actionEl = document.getElementById("action");
  if (!actionEl) return;
  actionEl.textContent = message;
  if (color) {
    actionEl.style.color = color;
    actionEl.style.fontWeight = "bold";
  } else {
    actionEl.style.color = "white";
    actionEl.style.fontWeight = "normal";
  }
}

// ============================================
// RESPONSIVE MOBILE NAVBAR TOGGLE
// ============================================
function setupMobileNav() {
  document.querySelectorAll(".Index-navbar").forEach(function (navbar) {
    const links = navbar.querySelector(".links");
    if (!links || navbar.querySelector(".nav-toggle")) return;

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "nav-toggle";
    toggleBtn.setAttribute("aria-label", "Toggle navigation menu");
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.innerHTML =
      '<span class="nav-toggle-bar"></span>' +
      '<span class="nav-toggle-bar"></span>' +
      '<span class="nav-toggle-bar"></span>';

    navbar.insertBefore(toggleBtn, links);

    function setOpen(isOpen) {
      navbar.classList.toggle("nav-open", isOpen);
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    }

    toggleBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      setOpen(!navbar.classList.contains("nav-open"));
    });

    links.querySelectorAll("a, button").forEach(function (item) {
      item.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("click", function (event) {
      if (!navbar.contains(event.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) {
        setOpen(false);
      }
    });
  });
}

// ============================================
// TOGGLE PASSWORD VISIBILITY (Eye Icon)
// ============================================
function setupPasswordToggles() {
  const wrappers = document.querySelectorAll(".password-wrapper");

  wrappers.forEach(function (wrapper) {
    const eyeBox = wrapper.querySelector(".eyebox");
    const passwordInput =
      wrapper.querySelector(".input-password") ||
      wrapper.querySelector(".input-confpassword");
    const eyeIcon = eyeBox ? eyeBox.querySelector("i") : null;

    if (eyeBox && passwordInput && eyeIcon) {
      eyeBox.addEventListener("click", function () {
        if (passwordInput.type === "password") {
          passwordInput.type = "text";
          eyeIcon.classList.remove("fa-eye");
          eyeIcon.classList.add("fa-eye-slash");
        } else {
          passwordInput.type = "password";
          eyeIcon.classList.remove("fa-eye-slash");
          eyeIcon.classList.add("fa-eye");
        }
      });
    }
  });
}

// ============================================
// GET CURRENT PAGE NAME
// ============================================

const VALID_TEMPLATE_PAGES = [
  "",
  "404.html",
  "About-us.html",
  "Admin.html",
  "Aston-Martin-Vantage.html",
  "Audi-R8-V10.html",
  "Audi-RS7.html",
  "BMW-IX3.html",
  "Bmw-m4.html",
  "Buy-Browse.html",
  "ChangePass.html",
  "Chevrolet-Corvette-C8.html",
  "Contact-dealer-Aston-Martin-Vantage.html",
  "Contact-dealer-Audi-R8-V10.html",
  "Contact-dealer-Audi-rs7.html",
  "Contact-dealer-BMW-IX3.html",
  "Contact-dealer-bmw-m4.html",
  "Contact-dealer-Chevrolet-Corvette-C8.html",
  "Contact-dealer-DODGE CHALLENGER SRT® HELLCAT.html",
  "Contact-dealer-Dodge.html",
  "Contact-dealer-Ferrari-296-GTB.html",
  "Contact-dealer-Ford-Mustang.html",
  "Contact-dealer-Hummer EV.html",
  "Contact-dealer-Lamborghini-Huracan.html",
  "Contact-dealer-McLaren-720S.html",
  "Contact-dealer-Mercades-AMG-GT.html",
  "Contact-dealer-Mercedes-G63-AMG.html",
  "Contact-dealer-Nissan-GT-R.html",
  "Contact-dealer-Peugeot-208.html",
  "Contact-dealer-Porche-911.html",
  "Contact-dealer-Range-Rover-Sport.html",
  "Contact-dealer-Tesla-cybertruck.html",
  "Contact-dealer-Toyota-GR-Supra.html",
  "Contact-Us.html",
  "DODGE CHALLENGER SRT® HELLCAT.html",
  "Dodge.html",
  "Ferrari-296-GTB.html",
  "Ford-Mustang.html",
  "Hummer EV.html",
  "index.html",
  "Lamborghini-Huracan.html",
  "Login.html",
  "McLaren-720S.html",
  "Mercades-AMG-GT.html",
  "Mercedes-G63-AMG.html",
  "Messages.html",
  "Nissan-GT-R.html",
  "OTP.html",
  "Peugeot-208.html",
  "Porche-911.html",
  "Range-Rover-Sport.html",
  "SendOTP.html",
  "Signup.html",
  "Tesla-cybertruck.html",
  "Toyota-GR-Supra.html",
];

function getCurrentPage() {
  const path = window.location.pathname;
  const page = path.split("/").pop();
  try {
    return decodeURIComponent(page);
  } catch {
    return page;
  }
}

function enforceValidTemplatePage() {
  const page = getCurrentPage();
  if (!VALID_TEMPLATE_PAGES.includes(page)) {
    window.location.replace("404.html");
  }
}

// ============================================
// LOGIN VALIDATION
// ============================================

function validateLogin() {
  let UsernameInput = document.querySelector(".input-username");
  let Username = UsernameInput ? UsernameInput.value.trim() : "";
  let PasswordInput = document.querySelector(".input-password");
  let Password = PasswordInput ? PasswordInput.value.trim() : "";

  const Uline = document.getElementById("Uline");
  const Pline = document.getElementById("Pline");

  if (Uline) Uline.style.backgroundColor = "#666";
  if (Pline) Pline.style.backgroundColor = "#666";

  if (Username === "" && Password === "") {
    document.getElementById("action").textContent =
      "Please Enter Your Username and Password";
    if (Uline) Uline.style.backgroundColor = "red";
    if (Pline) Pline.style.backgroundColor = "red";
    return;
  }

  if (Username === "") {
    document.getElementById("action").textContent = "Please Enter Your Username";
    if (Uline) Uline.style.backgroundColor = "red";
    return;
  }

  if (Password === "") {
    document.getElementById("action").textContent = "Please Enter Your Password";
    if (Pline) Pline.style.backgroundColor = "red";
    return;
  }

  if (Password.length < 8) {
    document.getElementById("action").textContent =
      "Password Must Be At Least 8 Characters Long";
    if (Pline) Pline.style.backgroundColor = "red";
    return;
  }

  if (Password.length >= 64) {
    document.getElementById("action").textContent =
      "Password Must Be Less Than 64 Characters Long";
    if (Pline) Pline.style.backgroundColor = "red";
    return;
  }

  if (Username.length >= 32) {
    document.getElementById("action").textContent =
      "Username Must Be Less Than 32 Characters Long";
    if (Uline) Uline.style.backgroundColor = "red";
    return;
  }

  if (Username.length < 3) {
    document.getElementById("action").textContent =
      "Username Must Be At Least 3 Characters Long";
    if (Uline) Uline.style.backgroundColor = "red";
    return;
  }

  document.getElementById("action").textContent =
    "Login Successful! Redirecting...";
  if (Uline) Uline.style.backgroundColor = "green";
  if (Pline) Pline.style.backgroundColor = "green";

  setTimeout(function () {
    window.location.href = "index.html";
  }, 1000);
}

// ============================================
// SIGNUP VALIDATION
// ============================================

async function validateSignup(event) {
  if (event) event.preventDefault();
  let UsernameInput = document.querySelector(".input-username");
  let Username = UsernameInput ? UsernameInput.value.trim() : "";
  let PasswordInput = document.querySelector(".input-password");
  let Password = PasswordInput ? PasswordInput.value : "";
  let ConfPassInput = document.querySelector(".input-confpassword");
  let ConfPass = ConfPassInput ? ConfPassInput.value : "";
  let EmailInput = document.querySelector(".input-email");
  let Email = EmailInput ? EmailInput.value.trim() : "";

  const Uline = document.getElementById("Uline");
  const Pline = document.getElementById("Pline");
  const Eline = document.getElementById("Eline");
  const cPline = document.getElementById("cPline");

  if (Uline) Uline.style.backgroundColor = "#666";
  if (Pline) Pline.style.backgroundColor = "#666";
  if (Eline) Eline.style.backgroundColor = "#666";
  if (cPline) cPline.style.backgroundColor = "#666";

  if (Email === "" && Username === "" && Password === "") {
    setActionMessage(
      "Please Enter Your Email, Username and Password",
      "#dc3545",
    );
    if (Eline) Eline.style.backgroundColor = "red";
    if (Uline) Uline.style.backgroundColor = "red";
    if (Pline) Pline.style.backgroundColor = "red";
    return;
  }

  if (Username === "" && Password === "") {
    setActionMessage("Please Enter Your Username and Password", "#dc3545");
    if (Uline) Uline.style.backgroundColor = "red";
    if (Pline) Pline.style.backgroundColor = "red";
    return;
  }

  if (Email === "" && Password === "") {
    setActionMessage("Please Enter Your Email and Password", "#dc3545");
    if (Eline) Eline.style.backgroundColor = "red";
    if (Pline) Pline.style.backgroundColor = "red";
    return;
  }

  if (Email === "" && Username === "") {
    setActionMessage("Please Enter Your Email and Username", "#dc3545");
    if (Eline) Eline.style.backgroundColor = "red";
    if (Uline) Uline.style.backgroundColor = "red";
    return;
  }

  if (Email === "") {
    setActionMessage("Please Enter Your Email", "#dc3545");
    if (Eline) Eline.style.backgroundColor = "red";
    return;
  }

  if (Username === "") {
    setActionMessage("Please Enter Your Username", "#dc3545");
    if (Uline) Uline.style.backgroundColor = "red";
    return;
  }

  if (Password === "") {
    setActionMessage("Please Enter Your Password", "#dc3545");
    if (Pline) Pline.style.backgroundColor = "red";
    return;
  }

  if (Password.length < 8) {
    setActionMessage(
      "Password Must Be At Least 8 Characters Long",
      "#dc3545",
    );
    if (Pline) Pline.style.backgroundColor = "red";
    return;
  }

  if (Password.length >= 64) {
    setActionMessage(
      "Password Must Be Less Than 64 Characters Long",
      "#dc3545",
    );
    if (Pline) Pline.style.backgroundColor = "red";
    return;
  }

  if (!Email.includes("@") || !Email.includes(".")) {
    setActionMessage("Please Enter A Valid Email Address", "#dc3545");
    if (Eline) Eline.style.backgroundColor = "red";
    return;
  }

  if (ConfPass === "") {
    setActionMessage("Please Confirm Your Password", "#dc3545");
    if (cPline) cPline.style.backgroundColor = "red";
    return;
  }

  if (ConfPass !== Password) {
    setActionMessage("Confirm Password Is Incorrect", "#dc3545");
    if (cPline) cPline.style.backgroundColor = "red";
    return;
  }

  if (Username.length >= 32) {
    setActionMessage(
      "Username Must Be Less Than 32 Characters Long",
      "#dc3545",
    );
    if (Uline) Uline.style.backgroundColor = "red";
    return;
  }

  if (Username.length < 3) {
    setActionMessage(
      "Username Must Be At Least 3 Characters Long",
      "#dc3545",
    );
    if (Uline) Uline.style.backgroundColor = "red";
    return;
  }

  try {
    setActionMessage("Creating account...");
    const response = await fetch(`${getApiBaseUrl()}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: Email,
        username: Username,
        password: Password,
      }),
    });

    const data = await response.json().catch(() => ({}));

    if (response.ok) {
      setActionMessage("SignUp Successful! Redirecting to login...", "#28a745");
      if (Uline) Uline.style.backgroundColor = "green";
      if (Pline) Pline.style.backgroundColor = "green";
      if (Eline) Eline.style.backgroundColor = "green";
      if (cPline) cPline.style.backgroundColor = "green";
      setTimeout(function () {
        window.location.href = "Login.html";
      }, 1500);
    } else {
      setActionMessage(data.message || "Registration failed.", "#dc3545");
      if (Eline) Eline.style.backgroundColor = "red";
    }
  } catch (error) {
    setActionMessage("Server is not responding!", "#dc3545");
    console.error("Registration error:", error);
  }
}

// ============================================
// SEND OTP VALIDATION (Backend Connected)
// ============================================

async function validateSendOTP() {
  let UsernameInput = document.querySelector(".input-username");
  let Username = UsernameInput ? UsernameInput.value.trim() : "";
  let EmailInput = document.querySelector(".input-email");
  let Email = EmailInput ? EmailInput.value.trim() : "";

  const Uline = document.getElementById("Uline");
  const Eline = document.getElementById("Eline");

  if (Uline) Uline.style.backgroundColor = "#666";
  if (Eline) Eline.style.backgroundColor = "#666";

  if (Email === "" && Username === "") {
    setActionMessage("Please Enter Your Email and Username", "#dc3545");
    if (Eline) Eline.style.backgroundColor = "red";
    if (Uline) Uline.style.backgroundColor = "red";
    return;
  }

  if (Email === "") {
    setActionMessage("Please Enter Your Email", "#dc3545");
    if (Eline) Eline.style.backgroundColor = "red";
    return;
  }

  if (Username === "") {
    setActionMessage("Please Enter Your Username", "#dc3545");
    if (Uline) Uline.style.backgroundColor = "red";
    return;
  }

  if (!Email.includes("@") || !Email.includes(".")) {
    setActionMessage("Please Enter A Valid Email Address", "#dc3545");
    if (Eline) Eline.style.backgroundColor = "red";
    return;
  }

  if (Username.length >= 32) {
    setActionMessage("Username Must Be Less Than 32 Characters Long", "#dc3545");
    if (Uline) Uline.style.backgroundColor = "red";
    return;
  }

  if (Username.length < 3) {
    setActionMessage("Username Must Be At Least 3 Characters Long", "#dc3545");
    if (Uline) Uline.style.backgroundColor = "red";
    return;
  }

  try {
    setActionMessage("Sending OTP code...");
    const response = await fetch(`${getApiBaseUrl()}/api/auth/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: Email, username: Username }),
    });
    const data = await response.json().catch(() => ({}));

    if (response.ok) {
      sessionStorage.setItem("resetEmail", Email.toLowerCase());
      setActionMessage(
        data.message || "Code sent! Redirecting...",
        "#28a745",
      );
      if (Uline) Uline.style.backgroundColor = "green";
      if (Eline) Eline.style.backgroundColor = "green";

      setTimeout(function () {
        window.location.href = "OTP.html";
      }, 1400);
    } else {
      setActionMessage(data.message || "Failed to send OTP code.", "#dc3545");
      if (Eline) Eline.style.backgroundColor = "red";
    }
  } catch (error) {
    setActionMessage("Server is not responding!", "#dc3545");
    console.error("Send OTP error:", error);
  }
}

// ============================================
// OTP VALIDATION (Backend Connected)
// ============================================

async function validateOTP() {
  let OTPInput = document.querySelector(".input-OTP");
  let UserOTP = OTPInput ? OTPInput.value.trim() : "";
  const email = sessionStorage.getItem("resetEmail") || "";

  const Oline = document.getElementById("Oline");
  if (Oline) Oline.style.backgroundColor = "#666";

  if (!email) {
    setActionMessage(
      "Reset session not found. Please start from Forgot Password.",
      "#dc3545",
    );
    if (Oline) Oline.style.backgroundColor = "red";
    return;
  }

  if (!/^\d{6}$/.test(UserOTP)) {
    setActionMessage("Please enter a valid 6-digit OTP code.", "#dc3545");
    if (Oline) Oline.style.backgroundColor = "red";
    return;
  }

  try {
    setActionMessage("Verifying OTP code...");
    const response = await fetch(`${getApiBaseUrl()}/api/auth/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp: UserOTP }),
    });
    const data = await response.json().catch(() => ({}));

    if (response.ok && data.resetToken) {
      sessionStorage.setItem("resetToken", data.resetToken);
      setActionMessage(
        "OTP Code Verified Successfully! Redirecting...",
        "#28a745",
      );
      if (Oline) Oline.style.backgroundColor = "green";

      setTimeout(function () {
        window.location.href = "ChangePass.html";
      }, 1200);
    } else {
      setActionMessage(data.message || "Invalid OTP Code!", "#dc3545");
      if (Oline) Oline.style.backgroundColor = "red";
    }
  } catch (error) {
    setActionMessage("Server is not responding!", "#dc3545");
    console.error("Verify OTP error:", error);
  }
}

// ============================================
// CHANGE PASSWORD VALIDATION (Backend Connected)
// ============================================

async function validateChangePass() {
  const passwordInputs = document.querySelectorAll(".input-password");

  const newPassword = passwordInputs[0] ? passwordInputs[0].value : "";
  const confirmPassword = passwordInputs[1] ? passwordInputs[1].value : "";
  const resetToken = sessionStorage.getItem("resetToken") || "";

  const line1 = document.getElementById("Pline1");
  const line2 = document.getElementById("Pline2");
  const lines = [line1, line2].filter((line) => line !== null);

  lines.forEach(function (line) {
    line.style.backgroundColor = "#666";
  });

  if (!resetToken) {
    setActionMessage(
      "Reset session expired. Please request a new OTP code.",
      "#dc3545",
    );
    return;
  }

  if (newPassword === "" && confirmPassword === "") {
    setActionMessage(
      "Please Enter Your New Password and Confirm It",
      "#dc3545",
    );
    lines.forEach(function (line) {
      line.style.backgroundColor = "red";
    });
    return;
  }

  if (newPassword === "") {
    setActionMessage("Please Enter Your New Password", "#dc3545");
    if (lines[0]) lines[0].style.backgroundColor = "red";
    return;
  }

  if (confirmPassword === "") {
    setActionMessage("Please Confirm Your Password", "#dc3545");
    if (lines[1]) lines[1].style.backgroundColor = "red";
    return;
  }

  if (newPassword !== confirmPassword) {
    setActionMessage("Passwords Do Not Match!", "#dc3545");
    lines.forEach(function (line) {
      line.style.backgroundColor = "red";
    });
    return;
  }

  if (newPassword.length < 8) {
    setActionMessage("Password Must Be At Least 8 Characters Long", "#dc3545");
    lines.forEach(function (line) {
      line.style.backgroundColor = "red";
    });
    return;
  }

  if (newPassword.length >= 64) {
    setActionMessage("Password Must Be Less Than 64 Characters Long", "#dc3545");
    lines.forEach(function (line) {
      line.style.backgroundColor = "red";
    });
    return;
  }

  try {
    setActionMessage("Updating password...");
    const response = await fetch(`${getApiBaseUrl()}/api/auth/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resetToken, newPassword, confirmPassword }),
    });
    const data = await response.json().catch(() => ({}));

    if (response.ok) {
      sessionStorage.removeItem("resetToken");
      sessionStorage.removeItem("resetEmail");
      setActionMessage(
        data.message || "Password Changed Successfully! Redirecting...",
        "#28a745",
      );
      lines.forEach(function (line) {
        line.style.backgroundColor = "green";
      });
      setTimeout(function () {
        window.location.href = "Login.html";
      }, 1400);
    } else {
      setActionMessage(
        data.message || "Failed to update password.",
        "#dc3545",
      );
      lines.forEach(function (line) {
        line.style.backgroundColor = "red";
      });
    }
  } catch (error) {
    setActionMessage("Server is not responding!", "#dc3545");
    console.error("Reset password error:", error);
  }
}

const DEALER_EMAIL = "Patrickasaad0@gmail.com";

// ============================================
// LOCK LOGO FROM DRAGGING
// ============================================
function setupLogoProtection() {
  document.querySelectorAll(".logo, .Index-navbar img").forEach(function (img) {
    img.setAttribute("draggable", "false");
    img.addEventListener("dragstart", function (event) {
      event.preventDefault();
    });
  });
}

// ============================================
// SEARCH FUNCTIONALITY (Buy-Browse Page)
// ============================================

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeUrl(url, fallback) {
  const raw = String(url || "").trim();
  if (!raw) return fallback || "";
  if (raw.startsWith("//")) return fallback || "";
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw)) {
    try {
      const parsed = new URL(raw);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return raw;
      }
      return fallback || "";
    } catch {
      return fallback || "";
    }
  }
  return raw;
}

async function loadDynamicCars() {
  const grid = document.querySelector(".cars-grid");
  if (!grid) return;

  try {
    const response = await fetch(`${getApiBaseUrl()}/api/cars`);
    if (!response.ok) return;
    const result = await response.json().catch(() => ({}));
    const cars = Array.isArray(result.data) ? result.data : [];

    cars.forEach(function (car) {
      const card = document.createElement("div");
      card.className = "car-card car-appear";
      const safeName = escapeHtml(car.name);
      const safeSubtitle = escapeHtml(car.subtitle);
      const safeImage = escapeHtml(sanitizeUrl(car.imageUrl, ""));
      const formattedPrice = Number(car.price || 0).toLocaleString("en-US");
      const safeDetailUrl = sanitizeUrl(car.detailUrl, "");
      const detailHref = safeDetailUrl
        ? escapeHtml(safeDetailUrl)
        : `Contact-Us.html`;

      card.innerHTML =
        `<img src="${safeImage}" alt="${safeName}" loading="lazy" />` +
        `<div class="car-info">` +
        `<h3>${safeName}</h3>` +
        `<p>${safeSubtitle}</p>` +
        `<h4>$${formattedPrice}</h4>` +
        `<a href="${detailHref}" class="car-btn">${safeDetailUrl ? "View Details" : "Inquire Now"}</a>` +
        `</div>`;

      grid.prepend(card);
    });
  } catch {
    // Backend may be offline when viewing static HTML directly
  }
}

function setupSearch() {
  const searchInput = document.querySelector(".car-search");
  const searchBtn = document.querySelector(".search-btn");
  const noResultsMsg = document.getElementById("no-results-msg");

  // If no search elements exist, exit
  if (!searchInput || !searchBtn || !document.querySelector(".cars-grid")) {
    return;
  }

  function animateCard(card, index) {
    card.classList.remove("car-appear");
    card.style.animationDelay = `${Math.min(index * 45, 360)}ms`;
    // Force reflow so the animation replays cleanly every search
    void card.offsetWidth;
    card.classList.add("car-appear");
  }

  function filterCars() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const carCards = document.querySelectorAll(".car-card");
    let visibleCount = 0;

    carCards.forEach(function (card) {
      const nameEl = card.querySelector(".car-info h3");
      const descEl = card.querySelector(".car-info p");
      const carName = nameEl ? nameEl.textContent.toLowerCase() : "";
      const carDesc = descEl ? descEl.textContent.toLowerCase() : "";

      const matches =
        carName.includes(searchTerm) || carDesc.includes(searchTerm);

      if (matches) {
        card.style.display = "flex";
        animateCard(card, visibleCount);
        visibleCount++;
      } else {
        card.style.display = "none";
        card.classList.remove("car-appear");
      }
    });

    if (noResultsMsg) {
      noResultsMsg.style.display = visibleCount === 0 ? "block" : "none";
    }
  }

  // Initial staggered entrance animation
  document.querySelectorAll(".car-card").forEach(function (card, index) {
    animateCard(card, index);
  });

  // Button click
  searchBtn.addEventListener("click", filterCars);

  // Enter key
  searchInput.addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
      filterCars();
    }
  });

  // Live search (as you type)
  searchInput.addEventListener("input", filterCars);
}

// ============================================
// CONTACT DEALER FORM (Send to Patrickasaad0@gmail.com)
// ============================================
function getDealerCarName(form) {
  if (form.dataset.car) {
    return form.dataset.car;
  }
  const subtitle = document.querySelector(".dealer-subtitle");
  if (subtitle) {
    const match = subtitle.textContent.match(/Interested in the\s+([^?]+)\?/i);
    if (match && match[1]) {
      return match[1].trim();
    }
  }
  return document.title.replace(/^Contact Dealer\s*-?\s*/i, "").trim() || "Vehicle";
}

function showDealerStatus(form, html, isError) {
  let statusEl = form.querySelector(".dealer-status-msg");
  if (!statusEl) {
    statusEl = document.createElement("div");
    statusEl.className = "dealer-status-msg";
    form.appendChild(statusEl);
  }
  statusEl.classList.toggle("error", Boolean(isError));
  statusEl.innerHTML = html;
}

async function validateContactDealer(event) {
  if (event) event.preventDefault();
  const form =
    (event && event.target && event.target.closest(".dealer-form")) ||
    document.querySelector(".dealer-form");
  if (!form) return;

  const textInput = form.querySelector('input[type="text"]');
  const emailInput = form.querySelector('input[type="email"]');
  const phoneInput = form.querySelector('input[type="tel"]');
  const messageInput = form.querySelector(".dealer-message");

  const name = textInput ? textInput.value.trim() : "";
  const email = emailInput ? emailInput.value.trim() : "";
  const phone = phoneInput ? phoneInput.value.trim() : "";
  const message = messageInput ? messageInput.value.trim() : "";

  if (!name || !email || !phone) {
    showDealerStatus(
      form,
      "Please fill in your full name, email address, and phone number.",
      true,
    );
    return;
  }

  const carName = getDealerCarName(form);
  const token = localStorage.getItem("authToken");
  const isLoggedIn = Boolean(
    token && token !== "undefined" && token !== "null",
  );

  const headers = { "Content-Type": "application/json" };
  if (isLoggedIn) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${getApiBaseUrl()}/api/inquiries`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        carName,
        fullName: name,
        email,
        phone,
        message,
      }),
    });
    const result = await res.json().catch(() => ({}));

    if (res.ok) {
      form.reset();
      if (isLoggedIn) {
        showDealerStatus(
          form,
          `Your inquiry for <strong>${escapeHtml(carName)}</strong> has been sent to our Admin Panel.<br>` +
            `<a href="Messages.html">Open My Messages</a> to chat directly with our team.`,
          false,
        );
      } else {
        showDealerStatus(
          form,
          `Your inquiry for <strong>${escapeHtml(carName)}</strong> has been sent to our Admin Panel.<br>` +
            `Tip: <a href="Login.html">Log in</a> before sending an inquiry if you want to chat with our team directly.`,
          false,
        );
      }
    } else {
      showDealerStatus(
        form,
        escapeHtml(
          result.message || "Could not send your inquiry. Please try again.",
        ),
        true,
      );
    }
  } catch {
    showDealerStatus(
      form,
      "Server is not responding. Please make sure the backend is running and try again.",
      true,
    );
  }
}

function setupContactDealerForms() {
  document.querySelectorAll(".dealer-form").forEach(function (form) {
    form.addEventListener("submit", validateContactDealer);
  });
}

// ============================================
// PAGE ROUTER
// ============================================

function Check(event) {
  const page = getCurrentPage();

  if (page.toLowerCase().includes("contact-dealer-")) {
    validateContactDealer(event);
    return;
  }

  switch (page) {
    case "Contact-Dealer.html":
      validateContactDealer(event);
      break;
    case "Login.html":
      validateLogin();
      break;
    case "Signup.html":
      validateSignup(event);
      break;
    case "SendOTP.html":
      validateSendOTP();
      break;
    case "OTP.html":
      validateOTP();
      break;
    case "ChangePass.html":
      validateChangePass();
      break;
    default:
      window.location.href = "404.html";
  }
}

// ============================================
// SETUP - Runs when page loads
// ============================================

document.addEventListener("DOMContentLoaded", function () {
  enforceValidTemplatePage();
  setupMobileNav();
  setupLogoProtection();
  setupPasswordToggles();
  loadDynamicCars();
  setupSearch();
  setupContactDealerForms();

  const signupForm = document.getElementById("signupForm");
  if (signupForm) {
    signupForm.addEventListener("submit", validateSignup);
  } else {
    const signupBtn = document.querySelector(".signup-btn");
    if (signupBtn) {
      signupBtn.addEventListener("click", validateSignup);
    }
  }

  // AUTH NAVIGATION TOGGLE
  const guestLinks = document.getElementById("guest-links");
  const signOutBtn = document.getElementById("signOutBtn");

  // Check if a valid authToken exists in storage
  const token = localStorage.getItem("authToken");
  const isLoggedIn = Boolean(
    token && token !== "undefined" && token !== "null",
  );

  if (guestLinks && signOutBtn) {
    if (isLoggedIn) {
      guestLinks.style.display = "none";
      signOutBtn.style.display = "inline-block";

      // Inject Messages link for logged-in users
      const links = document.querySelector(".Index-navbar .links");
      if (links && !links.querySelector('a[href="Messages.html"]')) {
        const msgLink = document.createElement("a");
        msgLink.href = "Messages.html";
        msgLink.className = "nav-link";
        msgLink.textContent = "Messages";
        links.insertBefore(msgLink, signOutBtn);
      }

      // Check role from backend to show Admin Dashboard link for admins
      fetch(`${getApiBaseUrl()}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          const role = data?.user?.role?.toLowerCase();
          if (role === "admin") {
            if (links && !links.querySelector('a[href="Admin.html"]')) {
              const adminLink = document.createElement("a");
              adminLink.href = "Admin.html";
              adminLink.className = "nav-link";
              adminLink.textContent = "Admin";
              links.insertBefore(adminLink, signOutBtn);
            }
          }
        })
        .catch(() => {});
    } else {
      guestLinks.style.display = "flex";
      signOutBtn.style.display = "none";
    }
  }

  // Sign Out functionality
  if (signOutBtn) {
    signOutBtn.addEventListener("click", function () {
      localStorage.removeItem("authToken");
      window.location.href = "index.html";
    });
  }
});
