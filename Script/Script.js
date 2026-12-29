function getApiBaseUrl() {
  if (
    window.location.protocol === "http:" ||
    window.location.protocol === "https:"
  ) {
    return window.location.origin;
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
    document.getElementById("action").innerHTML =
      "Please Enter Your Username and Password";
    if (Uline) Uline.style.backgroundColor = "red";
    if (Pline) Pline.style.backgroundColor = "red";
    return;
  }

  if (Username === "") {
    document.getElementById("action").innerHTML = "Please Enter Your Username";
    if (Uline) Uline.style.backgroundColor = "red";
    return;
  }

  if (Password === "") {
    document.getElementById("action").innerHTML = "Please Enter Your Password";
    if (Pline) Pline.style.backgroundColor = "red";
    return;
  }

  if (Password.length < 8) {
    document.getElementById("action").innerHTML =
      "Password Must Be At Least 8 Characters Long";
    if (Pline) Pline.style.backgroundColor = "red";
    return;
  }

  if (Password.length >= 64) {
    document.getElementById("action").innerHTML =
      "Password Must Be Less Than 64 Characters Long";
    if (Pline) Pline.style.backgroundColor = "red";
    return;
  }

  if (Username.length >= 32) {
    document.getElementById("action").innerHTML =
      "Username Must Be Less Than 32 Characters Long";
    if (Uline) Uline.style.backgroundColor = "red";
    return;
  }

  if (Username.length < 3) {
    document.getElementById("action").innerHTML =
      "Username Must Be At Least 3 Characters Long";
    if (Uline) Uline.style.backgroundColor = "red";
    return;
  }

  document.getElementById("action").innerHTML =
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
// SEND OTP VALIDATION
// ============================================

function validateSendOTP() {
  let UsernameInput = document.querySelector(".input-username");
  let Username = UsernameInput ? UsernameInput.value.trim() : "";
  let EmailInput = document.querySelector(".input-email");
  let Email = EmailInput ? EmailInput.value.trim() : "";

  const Uline = document.getElementById("Uline");
  const Eline = document.getElementById("Eline");

  if (Uline) Uline.style.backgroundColor = "#666";
  if (Eline) Eline.style.backgroundColor = "#666";

  if (Email === "" && Username === "") {
    document.getElementById("action").innerHTML =
      "Please Enter Your Email and Username";
    if (Eline) Eline.style.backgroundColor = "red";
    if (Uline) Uline.style.backgroundColor = "red";
    return;
  }

  if (Email === "") {
    document.getElementById("action").innerHTML = "Please Enter Your Email";
    if (Eline) Eline.style.backgroundColor = "red";
    return;
  }

  if (Username === "") {
    document.getElementById("action").innerHTML = "Please Enter Your Username";
    if (Uline) Uline.style.backgroundColor = "red";
    return;
  }

  if (!Email.includes("@") || !Email.includes(".")) {
    document.getElementById("action").innerHTML =
      "Please Enter A Valid Email Address";
    if (Eline) Eline.style.backgroundColor = "red";
    return;
  }

  if (Username.length >= 32) {
    document.getElementById("action").innerHTML =
      "Username Must Be Less Than 32 Characters Long";
    if (Uline) Uline.style.backgroundColor = "red";
    return;
  }

  if (Username.length < 3) {
    document.getElementById("action").innerHTML =
      "Username Must Be At Least 3 Characters Long";
    if (Uline) Uline.style.backgroundColor = "red";
    return;
  }

  document.getElementById("action").innerHTML = "Code Sent Successfully!";
  if (Uline) Uline.style.backgroundColor = "green";
  if (Eline) Eline.style.backgroundColor = "green";

  setTimeout(function () {
    window.location.href = "OTP.html";
  }, 2000);
}

// ============================================
// OTP VALIDATION
// ============================================

function validateOTP() {
  let OTPInput = document.querySelector(".input-OTP");
  let UserOTP = OTPInput ? OTPInput.value.trim() : "";
  const OTP = "416964";

  const Oline = document.getElementById("Oline");
  if (Oline) Oline.style.backgroundColor = "#666";

  if (UserOTP === OTP) {
    document.getElementById("action").innerHTML =
      "OTP Code Verified Successfully! Redirecting...";
    if (Oline) Oline.style.backgroundColor = "green";

    setTimeout(function () {
      window.location.href = "ChangePass.html";
    }, 2000);
  } else {
    document.getElementById("action").innerHTML = "Invalid OTP Code!";
    if (Oline) Oline.style.backgroundColor = "red";
  }
}

// ============================================
// CHANGE PASSWORD VALIDATION
// ============================================

function validateChangePass() {
  const passwordInputs = document.querySelectorAll(".input-password");

  const newPassword = passwordInputs[0] ? passwordInputs[0].value.trim() : "";
  const confirmPassword = passwordInputs[1]
    ? passwordInputs[1].value.trim()
    : "";

  const line1 = document.getElementById("Pline1");
  const line2 = document.getElementById("Pline2");
  const lines = [line1, line2].filter((line) => line !== null);

  lines.forEach(function (line) {
    line.style.backgroundColor = "#666";
  });

  if (newPassword === "" && confirmPassword === "") {
    document.getElementById("action").innerHTML =
      "Please Enter Your New Password and Confirm It";
    lines.forEach(function (line) {
      line.style.backgroundColor = "red";
    });
    return;
  }

  if (newPassword === "") {
    document.getElementById("action").innerHTML =
      "Please Enter Your New Password";
    if (lines[0]) lines[0].style.backgroundColor = "red";
    return;
  }

  if (confirmPassword === "") {
    document.getElementById("action").innerHTML =
      "Please Confirm Your Password";
    if (lines[1]) lines[1].style.backgroundColor = "red";
    return;
  }

  if (newPassword !== confirmPassword) {
    document.getElementById("action").innerHTML = "Passwords Do Not Match!";
    lines.forEach(function (line) {
      line.style.backgroundColor = "red";
    });
    return;
  }

  if (newPassword.length < 8) {
    document.getElementById("action").innerHTML =
      "Password Must Be At Least 8 Characters Long";
    lines.forEach(function (line) {
      line.style.backgroundColor = "red";
    });
    return;
  }

  if (newPassword.length >= 64) {
    document.getElementById("action").innerHTML =
      "Password Must Be Less Than 64 Characters Long";
    lines.forEach(function (line) {
      line.style.backgroundColor = "red";
    });
    return;
  }

  document.getElementById("action").innerHTML =
    "Password Changed Successfully!";
  lines.forEach(function (line) {
    line.style.backgroundColor = "green";
  });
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

function setupSearch() {
  const searchInput = document.querySelector(".car-search");
  const searchBtn = document.querySelector(".search-btn");
  const carCards = document.querySelectorAll(".car-card");
  const noResultsMsg = document.getElementById("no-results-msg");

  // If no search elements exist, exit
  if (!searchInput || !searchBtn || carCards.length === 0) {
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
  carCards.forEach(function (card, index) {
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

function validateContactDealer(event) {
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
  const subject = `Car Inquiry: ${carName} - ${name}`;
  const bodyLines = [
    `Car: ${carName}`,
    `Full Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    "",
    "Message:",
    message || "(No additional message provided.)",
  ];
  const body = bodyLines.join("\n");

  const gmailUrl =
    `https://mail.google.com/mail/?view=cm&fs=1` +
    `&to=${encodeURIComponent(DEALER_EMAIL)}` +
    `&su=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;
  const mailtoUrl =
    `mailto:${DEALER_EMAIL}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  const opened = window.open(gmailUrl, "_blank", "noopener,noreferrer");
  if (!opened) {
    window.location.href = mailtoUrl;
  }

  showDealerStatus(
    form,
    `Ready to send your inquiry for <strong>${carName}</strong> to <strong>${DEALER_EMAIL}</strong>.<br>` +
      `If Gmail didn't open automatically, <a href="${gmailUrl}" target="_blank" rel="noopener noreferrer">click here for Gmail</a> ` +
      `or <a href="${mailtoUrl}">open your email app</a>.`,
    false,
  );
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
