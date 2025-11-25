// ========================
// THEME TOGGLE
// ========================
const themeBtn = document.getElementById("theme-toggle");

// load saved theme
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    themeBtn.textContent = "🌙";
} else {
    themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        localStorage.setItem("theme", "light");
        themeBtn.textContent = "🌙";
    } else {
        localStorage.setItem("theme", "dark");
        themeBtn.textContent = "☀️";
    }
});


// ========================
// BUY POPUP (MODAL A)
// ========================
const modal = document.getElementById("buyModal");
const closeBtn = document.getElementById("closeModal");
const confirmBtn = document.getElementById("confirmBuy");

// Open modal
function openBuyModal(productName) {
    document.getElementById("productName").value = productName;
    modal.style.display = "flex";
}

// Close modal
function closeBuyModal() {
    modal.style.display = "none";
}

// Close modal button
closeBtn.addEventListener("click", closeBuyModal);

// Confirm buy
confirmBtn.addEventListener("click", () => {
    alert("Your request has been sent!");
    closeBuyModal();
});

// Close modal when clicking outside
window.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeBuyModal();
    }
});