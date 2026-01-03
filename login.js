import supabase from "./config.js";

// DOM Elements
const loginEmail = document.querySelector("#loginEmail");
const loginPassword = document.querySelector("#loginPassword");
const btnlogin = document.querySelector("#loginbtn");

btnlogin.addEventListener("click", async (e) => {
  e.preventDefault();

  if (!loginEmail.value || !loginPassword.value) {
    alert("Please fill all fields");
    return;
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: loginEmail.value.trim(),
    password: loginPassword.value.trim(),
  });

  if (error) {
    if (error.message.includes("Email not confirmed")) {
      alert("Please confirm your email first! Check your inbox.");
    } else {
      alert("Login failed: " + error.message);
    }
    console.log(error);
    return;
  }

  console.log("Login successful:", data);
  alert("Login successful!");

  // Redirect to protected page
  location.href = "journal.html";
});
