const button = document.querySelector(".btn");
const input = document.querySelector(".input");
const copyBtn = document.querySelector(".fa-copy");
const alert = document.querySelector(".alert-container");

button.addEventListener("click", () => {
  createPassword();
});

copyBtn.addEventListener("click", () => {
  copyPassword();
});

function createPassword() {
  const chars =
    "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let passwordLength = 16;
  let password = "";
  for (let i = 0; i < passwordLength; i++) {
    let randomNumber = Math.floor(Math.random() * chars.length);
    password += chars.substring(randomNumber, randomNumber + 1);
    input.value = password;
  }
}

function copyPassword() {
  if (input.value) {
    input.select();
    input.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(input.value);
    
    // Update alert text to show the copied password
    alert.textContent = `"${input.value}" copied to clipboard!`;
    alert.classList.remove("active");

    setTimeout(() => {
      alert.classList.add("active");
    }, 2000);
  }
}
