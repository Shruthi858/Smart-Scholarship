// ================= REGISTER =================
async function register() {
  const firstName = document.getElementById("firstName").value;
  const lastName = document.getElementById("lastName").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  try {
    const response = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        firstName,
        lastName,
        email,
        phone,
        password,
        confirmPassword
      })
    });

    const data = await response.json();

    if (response.ok) {
      alert("Registration Successful! Please login.");
      window.location.href = "login.html";
    } else {
      alert(data.message);
    }

  } catch (error) {
    console.error(error);
  }
}

// ================= LOGIN =================
async function login() {
  const emailOrPhone = document.getElementById("emailOrPhone").value;
  const password = document.getElementById("loginPassword").value;

  try {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ emailOrPhone, password })
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    localStorage.setItem("token", data.token);

    // 🔥 ALWAYS go to profile page
    window.location.href = "form.html";

  } catch (error) {
    console.error(error);
  }
}
  // Check Profile
async function checkProfileAndRedirect() {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch("http://localhost:5000/api/profile", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    if (response.status === 404) {
      window.location.href = "form.html";   // No profile
    } else {
      window.location.href = "results.html"; // Profile exists
    }

  } catch (error) {
    console.error(error);
  }
}
// ================= CREATE PROFILE =================
async function createProfile() {
  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please login first");
    window.location.href = "login.html";
    return;
  }

  const fullName = document.getElementById("fullName").value;
  const phone = document.getElementById("phone").value;
  const educationLevel = document.getElementById("educationLevel").value;
  const caste = document.getElementById("caste").value;
  const income = document.getElementById("income").value;
  const cgpa = document.getElementById("cgpa").value;
  const city = document.getElementById("city").value;
  const state = document.getElementById("state").value;
  const address = document.getElementById("address").value;

  try {
    const response = await fetch("http://localhost:5000/api/profile", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        fullName,
        phone,
        educationLevel,
        caste,
        income: Number(income),
        cgpa: Number(cgpa),
        city,
        state,
        address
      })
    });

    const data = await response.json(); // ← THIS WAS MISSING

    if (response.ok) {
      window.location.href = "results.html";
    } else {
      alert(data.message);
    }

  } catch (error) {
    console.error(error);
  }
}
// ================= LOAD MATCHED SCHOLARSHIPS =================
async function loadMatchedScholarships() {
  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "login.html";
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/profile/matches", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    const data = await response.json();   // IMPORTANT

    const container = document.getElementById("scholarshipContainer");
    container.innerHTML = "";

    if (!data.matchedScholarships || data.matchedScholarships.length === 0) {
      container.innerHTML = "<p>No scholarships found.</p>";
      return;
    }

    data.matchedScholarships.forEach(sch => {
      const card = document.createElement("div");
      card.classList.add("scholarship-card");

      card.innerHTML = `
        <h3>${sch["Scholarship Name"]}</h3>
        <p><strong>Provider:</strong> ${sch.Provider}</p>
        <p><strong>Max Income:</strong> ₹${sch["Max Family Income (INR)"]}</p>
        <p><strong>Award:</strong> ₹${sch["Max Award Amount (INR)"]}</p>
        <button onclick="applyScholarship('${sch.officialLink}')">
          Apply
        </button>
      `;

      container.appendChild(card);
    });

  } catch (error) {
    console.error("Error loading scholarships:", error);
  }
}

// ================= APPLY =================
function applyScholarship(link) {
  if (!link) {
    alert("Official link not available");
    return;
  }

  window.open(link, "_blank");
}
// ================= LOGOUT =================
function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}


// Register form
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    register();
  });
}

// Login form
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    login();
  });
}
