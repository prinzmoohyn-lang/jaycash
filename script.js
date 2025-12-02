// =============================
// PAGE NAVIGATION
// =============================
const navLinks = document.querySelectorAll(".nav-links li");
const pages = document.querySelectorAll(".page");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    const page = link.getAttribute("data-page");

    // Highlight active nav link
    navLinks.forEach(l => l.classList.remove("active-link"));
    link.classList.add("active-link");

    // Show selected page
    pages.forEach(p => p.classList.remove("active"));
    document.getElementById(page).classList.add("active");
  });
});

// =============================
// WALLET BALANCE
// =============================
const mainBalance = document.getElementById("mainBalance");

// Temporary static balance (replace with Supabase later)
let balance = 1500;
mainBalance.textContent = balance;

// =============================
// SEND MONEY (Send Page)
// =============================
const sendBtn = document.getElementById("sendBtn");
const sendAmount = document.getElementById("sendAmount");
const recipient = document.getElementById("recipient");
const sendMessage = document.getElementById("sendMessage");

sendBtn.addEventListener("click", async () => {
  sendMessage.textContent = "";
  sendMessage.style.color = "red";

  const amount = parseFloat(sendAmount.value);
  const to = recipient.value.trim();

  // Validate PH number format (63 + 10 digits)
  if (!/^63\d{10}$/.test(to)) {
    sendMessage.textContent = "Invalid PH number. Format: 63 + 10 digits.";
    return;
  }

  if (isNaN(amount) || amount <= 0) {
    sendMessage.textContent = "Enter a valid amount.";
    return;
  }

  if (amount > balance) {
    sendMessage.textContent = "Insufficient balance.";
    return;
  }

  sendMessage.style.color = "black";
  sendMessage.textContent = "Processing...";

  try {
    // Simulate delay (will replace with Supabase call later)
    await new Promise(res => setTimeout(res, 800));

    balance -= amount;
    mainBalance.textContent = balance;

    sendMessage.style.color = "green";
    sendMessage.textContent = "Transaction successful!";

    // Reset inputs
    sendAmount.value = "";
    recipient.value = "";

  } catch (err) {
    sendMessage.style.color = "red";
    sendMessage.textContent = "Transaction failed.";
    console.error(err);
  }
});
