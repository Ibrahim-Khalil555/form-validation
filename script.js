const form = document.getElementById("signupForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  validateForm();
});

function validateForm() {
  let isValid = true;

  emailError.textContent = "";
  passwordError.textContent = "";

  if (emailInput.value === "") {
    emailError.textContent = "Email is required";
    isValid = false;
  } else if (!emailInput.value.includes("@")) {
    emailError.textContent = "Email must contain @";
    isValid = false;
  }

  if (passwordInput.value === "") {
    passwordError.textContent = "Password is required";
    isValid = false;
  } else if (passwordInput.value.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters";
    isValid = false;
  }

  if (isValid) {
    alert("Form submitted successfully");
  }
}
