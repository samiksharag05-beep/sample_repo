// Create background
document.body.style.margin = "0";
document.body.style.height = "100vh";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.background = "linear-gradient(to bottom, #4facfe, #00f2fe)";
document.body.style.fontFamily = "Arial, sans-serif";

// Create form container
const container = document.createElement("div");
container.style.background = "white";
container.style.padding = "30px";
container.style.borderRadius = "10px";
container.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
container.style.width = "300px";
container.style.textAlign = "center";

// Heading
const heading = document.createElement("h2");
heading.innerText = "Login Form";
heading.style.marginBottom = "20px";
container.appendChild(heading);

// Email input
const emailInput = document.createElement("input");
emailInput.type = "email";
emailInput.placeholder = "Email Address";
emailInput.style.width = "100%";
emailInput.style.padding = "10px";
emailInput.style.marginBottom = "15px";
emailInput.style.border = "1px solid #ccc";
emailInput.style.borderRadius = "5px";
container.appendChild(emailInput);

// Password input
const passwordInput = document.createElement("input");
passwordInput.type = "password";
passwordInput.placeholder = "Password";
passwordInput.style.width = "100%";
passwordInput.style.padding = "10px";
passwordInput.style.marginBottom = "15px";
passwordInput.style.border = "1px solid #ccc";
passwordInput.style.borderRadius = "5px";
container.appendChild(passwordInput);

// Login button
const loginBtn = document.createElement("button");
loginBtn.innerText = "Login";
loginBtn.style.width = "100%";
loginBtn.style.padding = "10px";
loginBtn.style.border = "none";
loginBtn.style.borderRadius = "5px";
loginBtn.style.background = "#007bff";
loginBtn.style.color = "white";
loginBtn.style.fontSize = "16px";
loginBtn.style.cursor = "pointer";
loginBtn.onmouseover = () => loginBtn.style.background = "#0056b3";
loginBtn.onmouseout = () => loginBtn.style.background = "#007bff";
container.appendChild(loginBtn);

// Forgot password link
const forgotLink = document.createElement("p");
forgotLink.innerHTML = <a href="#">Forgot password?</a>;
forgotLink.style.margin = "10px 0 5px";
forgotLink.style.fontSize = "14px";
container.appendChild(forgotLink);

// Signup link
const signupLink = document.createElement("p");
signupLink.innerHTML = Not yet member? <a href="#">Signup now</a>;
signupLink.style.fontSize = "14px";
container.appendChild(signupLink);

// Append container to body
document.body.appendChild(container);
