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
  "Audi-RS7.html",
  "BMW-IX3.html",
  "Bmw-m4.html",
  "Buy-Browse.html",
  "ChangePass.html",
  "Contact-dealer-Audi-rs7.html",
  "Contact-dealer-BMW-IX3.html",
  "Contact-dealer-bmw-m4.html",
  "Contact-dealer-DODGE CHALLENGER SRT® HELLCAT.html",
  "Contact-dealer-Dodge.html",
  "Contact-dealer-Ford-Mustang.html",
  "Contact-dealer-Hummer EV.html",
  "Contact-dealer-Mercades-AMG-GT.html",
  "Contact-dealer-Peugeot-208.html",
  "Contact-dealer-Porche-911.html",
  "Contact-dealer-Tesla-cybertruck.html",
  "Contact-Us.html",
  "DODGE CHALLENGER SRT® HELLCAT.html",
  "Dodge.html",
  "Ford-Mustang.html",
  "Hummer EV.html",
  "index.html",
  "Login.html",
  "Mercades-AMG-GT.html",
  "OTP.html",
  "Peugeot-208.html",
  "Porche-911.html",
  "SendOTP.html",
  "Signup.html",
  "Tesla-cybertruck.html",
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
  let Password = PasswordInput ? PasswordInput.value.trim() : "";
  let ConfPassInput = document.querySelector(".input-confpassword");
  let ConfPass = ConfPassInput ? ConfPassInput.value.trim() : "";
  let EmailInput = document.querySelector(".input-email");
  let Email = EmailInput ? EmailInput.value.trim() : "";
  const actionEl = document.getElementById("action");

  const Uline = document.getElementById("Uline");
  const Pline = document.getElementById("Pline");
  const Eline = document.getElementById("Eline");
  const cPline = document.getElementById("cPline");

  if (Uline) Uline.style.backgroundColor = "#666";
  if (Pline) Pline.style.backgroundColor = "#666";
  if (Eline) Eline.style.backgroundColor = "#666";
  if (cPline) cPline.style.backgroundColor = "#666";

  if (Email === "" && Username === "" && Password === "") {
    document.getElementById("action").innerHTML =
      "Please Enter Your Email, Username and Password";
    if (Eline) Eline.style.backgroundColor = "red";
    if (Uline) Uline.style.backgroundColor = "red";
    if (Pline) Pline.style.backgroundColor = "red";
    return;
  }

  if (Username === "" && Password === "") {
    document.getElementById("action").innerHTML =
      "Please Enter Your Username and Password";
    if (Uline) Uline.style.backgroundColor = "red";
    if (Pline) Pline.style.backgroundColor = "red";
    return;
  }

  if (Email === "" && Password === "") {
    document.getElementById("action").innerHTML =
      "Please Enter Your Email and Password";
    if (Eline) Eline.style.backgroundColor = "red";
    if (Pline) Pline.style.backgroundColor = "red";
    return;
  }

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

  if (!Email.includes("@") || !Email.includes(".")) {
    document.getElementById("action").innerHTML =
      "Please Enter A Valid Email Address";
    if (Eline) Eline.style.backgroundColor = "red";
    return;
  }

  if (ConfPass === "") {
    document.getElementById("action").innerHTML =
      "Please Confirm Your Password";
    if (cPline) cPline.style.backgroundColor = "red";
    return;
  }

  if (ConfPass !== Password) {
    document.getElementById("action").innerHTML =
      "Confirm Password Is Incorrect";
    if (cPline) cPline.style.backgroundColor = "red";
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

  try {
    if (actionEl) actionEl.innerHTML = "Creating account...";
    const response = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: Email,
        username: Username,
        password: Password,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      if (actionEl) actionEl.innerHTML = "SignUp Successful!";
      if (Uline) Uline.style.backgroundColor = "green";
      if (Pline) Pline.style.backgroundColor = "green";
      if (Eline) Eline.style.backgroundColor = "green";
      if (cPline) cPline.style.backgroundColor = "green";
      setTimeout(function () {
        window.location.href = "index.html";
      }, 1500);
    } else {
      if (actionEl) {
        actionEl.innerHTML = data.message || "Registration failed.";
      }
      if (Eline) Eline.style.backgroundColor = "red";
    }
  } catch (error) {
    if (actionEl) actionEl.innerHTML = "Server is not responding!";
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
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    if (noResultsMsg) {
      noResultsMsg.style.display = visibleCount === 0 ? "block" : "none";
    }
  }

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
// PAGE ROUTER
// ============================================

function Check() {
  const page = getCurrentPage();

  if (page.includes("Contact-Dealer-")) {
    validateContactDealer();
    return;
  }

  switch (page) {
    case "Contact-Dealer.html":
      validateContactDealer();
      break;
    case "Login.html":
      validateLogin();
      break;
    case "Signup.html":
      validateSignup();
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
      const validPages = [
        "Login.html",
        "Signup.html",
        "SendOTP.html",
        "OTP.html",
        "ChangePass.html",
      ];
      if (!validPages.includes(page)) {
        window.location.href = "404.html";
      }
  }
}

// ============================================
// SETUP - Runs when page loads
// ============================================

document.addEventListener("DOMContentLoaded", function () {
  enforceValidTemplatePage();
  setupPasswordToggles();
  setupSearch();
});

// ============================================
// NEW: CONTACT DEALER BACKEND LINK
// ============================================
async function validateContactDealer() {
  const nameInput = document.querySelector(
    ".dealer-input[placeholder='Your Name']",
  );
  const emailInput = document.querySelector(
    ".dealer-input[placeholder='Your Email']",
  );
  const messageInput = document.querySelector(".dealer-message");

  if (!nameInput || !emailInput || !messageInput) return;

  const token = localStorage.getItem("authToken");
  if (!token) {
    alert("You must be logged in to send an inquiry.");
    window.location.href = "Login.html";
    return;
  }

  if (
    nameInput.value.trim() === "" ||
    emailInput.value.trim() === "" ||
    messageInput.value.trim() === ""
  ) {
    alert("Please fill in all fields.");
    return;
  }

  try {
    const response = await fetch("http://localhost:3000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        message: messageInput.value.trim(),
        carName: document.getElementById("carNameDisplay")?.innerText,
      }),
    });

    if (response.ok) {
      alert("Inquiry sent successfully!");
    } else {
      alert("Failed to send inquiry.");
    }
  } catch (error) {
    console.error("Backend connection error:", error);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const signupBtn = document.querySelector(".signup-btn");

  if (signupBtn) {
    signupBtn.addEventListener("click", (e) => {
      e.preventDefault();
      validateSignup(e);
    });
  }
});

// ============================================
// AUTH NAVIGATION TOGGLE
// ============================================
document.addEventListener("DOMContentLoaded", function () {
  const guestLinks = document.getElementById("guest-links");
  const signOutBtn = document.getElementById("signOutBtn");

  // Check if a valid authToken exists in storage
  const token = localStorage.getItem("authToken");
  const isLoggedIn = Boolean(
    token && token !== "undefined" && token !== "null",
  );

  if (guestLinks && signOutBtn) {
    if (isLoggedIn) {
      // User is logged in: Hide Login/Register, show Sign Out
      guestLinks.style.display = "none";
      signOutBtn.style.display = "inline-block";
    } else {
      // User is logged out: Show Login/Register, hide Sign Out
      guestLinks.style.display = "flex";
      signOutBtn.style.display = "none";
    }
  }

  // Sign Out functionality
  if (signOutBtn) {
    signOutBtn.addEventListener("click", () => {
      localStorage.removeItem("authToken"); // Remove token
      window.location.href = "index.html"; // Redirect home
    });
  }
});
