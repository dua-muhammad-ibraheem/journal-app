import supabase from "./config.js";

// DOM Elements
const fullName = document.querySelector("#fullName");
const Email = document.querySelector("#Email");
const password = document.querySelector("#password");
const btnsignup = document.querySelector("#signupbtn");

btnsignup.addEventListener("click", async (e) => {
  e.preventDefault();

  if (!fullName.value || !Email.value || !password.value) {
    alert("Please fill all fields");
    return;
  }

  const { data, error } = await supabase.auth.signUp({
    email: Email.value.trim(),
    password: password.value.trim(),
    options: {
      data: { first_name: fullName.value.trim() },
    },
  });

  if (error) {
    console.log(`Signup Failed: ${error.message}`);
    alert("Signup failed: " + error.message);
    return;
  }

  console.log("Signup successful:", data);
  alert("Signup successful! Please check your email and confirm it before login.");

  // Clear input fields
  fullName.value = "";
  Email.value = "";
  password.value = "";

  // Redirect to login page
  location.href = "login.html";
});
