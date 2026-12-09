
// WAB DASHBOARD CONTROLS

// PAGE NAVIGATION

function navigate(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) return;

    selectedPage.classList.add("active");

    document.querySelectorAll(".nav-item").forEach(item => {
        item.classList.toggle(
            "selected",
            item.dataset.page === pageId
        );
    });
}

// NAVIGATION BUTTONS

document.querySelectorAll(".nav-item").forEach(button => {

    button.addEventListener("click", () => {
        navigate(button.dataset.page);
    });

});

// BALANCE VISIBILITY

let balanceVisible = true;

const balanceAmount = document.getElementById("balanceAmount");

document.getElementById("toggleBalance")
    .addEventListener("click", function() {

        balanceVisible = !balanceVisible;

        balanceAmount.textContent = balanceVisible
            ? "₦0.00"
            : "••••••••";

        this.textContent = balanceVisible ? "Hide" : "Show";

    });

// COPY ACCOUNT NUMBER

document.getElementById("copyAccount")
    .addEventListener("click", async function() {

        const account = document.getElementById(
            "accountNumber"
        ).textContent;

        try {
            await navigator.clipboard.writeText(account);
            showNotice("Account number copied");
        } catch (error) {
            showNotice("Copy is unavailable in this preview");
        }

    });

// NOTIFICATIONS

function showNotice(text) {

    const toast = document.getElementById("toast");

    toast.textContent = text;
    toast.style.display = "block";

    clearTimeout(window.wabToastTimer);

    window.wabToastTimer = setTimeout(() => {
        toast.style.display = "none";
    }, 2500);

}

// UPDATE CUSTOMER DISPLAY

function updateCustomer(name, email) {

    const firstName = name.trim().split(/\s+/)[0] || "Customer";
    const initial = firstName.charAt(0).toUpperCase();

    document.getElementById("customerName").textContent =
        firstName;

    document.getElementById("customerAvatar").textContent =
        initial;

    document.getElementById("profileAvatar").textContent =
        initial;

    document.getElementById("profileName").textContent =
        name;

    document.getElementById("profileEmail").textContent =
        email;
}

// INITIAL PAGE

navigate("homePage");
