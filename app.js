
// WAB FRONTEND DEMONSTRATION
// Real authentication will be added through the backend.

const loginScreen = document.getElementById("loginScreen");
const registerScreen = document.getElementById("registerScreen");
const bankScreen = document.getElementById("bankScreen");

const authMessage = document.getElementById("authMessage");
const registerMessage = document.getElementById("registerMessage");

// SHOW LOGIN

function openLogin() {

    loginScreen.classList.remove("hidden");
    registerScreen.classList.add("hidden");
    bankScreen.classList.add("hidden");

}

// SHOW REGISTRATION

function openRegister() {

    loginScreen.classList.add("hidden");
    registerScreen.classList.remove("hidden");
    bankScreen.classList.add("hidden");

}

// SHOW BANKING HOME

function openBank(name, email) {

    loginScreen.classList.add("hidden");
    registerScreen.classList.add("hidden");
    bankScreen.classList.remove("hidden");

    updateCustomer(name, email);
    navigate("homePage");

}

// SWITCH BUTTONS

document.getElementById("openRegister")
    .addEventListener("click", openRegister);

document.getElementById("openLogin")
    .addEventListener("click", openLogin);

// REGISTRATION

document.getElementById("registerForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        if (!this.reportValidity()) return;

        const name = document.getElementById("fullName").value.trim();

        const email = document.getElementById("registerEmail").value.trim();

        const password = document.getElementById("registerPassword").value;

        if (password.length < 8) {
            registerMessage.textContent =
                "Password must have at least 8 characters.";
            return;
        }

        // DEMO ONLY: Do not store passwords.
        // No real account is created here.

        registerMessage.textContent =
            "Opening the WAB dashboard demonstration...";

        setTimeout(() => {
            this.reset();
            openBank(name, email);
        }, 500);

    });

// LOGIN

document.getElementById("loginForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        if (!this.reportValidity()) return;

        const email = document.getElementById("loginEmail").value.trim();

        authMessage.textContent =
            "Opening the WAB dashboard demonstration...";

        setTimeout(() => {
            this.reset();

            const savedName = email.split("@")[0];

            openBank(savedName, email);

        }, 500);

    });

// LOGOUT

document.getElementById("logoutBtn")
    .addEventListener("click", () => {

        openLogin();

        authMessage.textContent =
            "You have exited the WAB demonstration.";

    });

// START APPLICATION

openLogin();

console.log("WAB 2.0 frontend is ready.");



// ===================================
// WAB 3.0 - ANDROID NOTIFICATIONS
// ===================================

let wabServiceWorker = null;

// Register service worker
async function registerWABNotifications() {

    if (!("serviceWorker" in navigator)) {
        console.log("Service workers not supported.");
        return false;
    }

    if (!window.isSecureContext) {
        console.log(
            "WAB needs HTTPS or localhost for notifications."
        );
        return false;
    }

    try {

        wabServiceWorker =
            await navigator.serviceWorker.register(
                "./service-worker.js"
            );

        await navigator.serviceWorker.ready;

        console.log("WAB service worker registered.");

        return true;

    } catch (error) {

        console.error("Registration failed:", error);

        return false;
    }
}

// Register when app starts
registerWABNotifications();

// Notification permission button
const notificationButton =
    document.getElementById("enableNotificationsBtn");

if (notificationButton) {

    notificationButton.addEventListener("click", async () => {

        if (!("Notification" in window)) {
            alert("Your browser does not support notifications.");
            return;
        }

        if (!window.isSecureContext) {
            alert(
                "Please open WAB using HTTPS to enable notifications."
            );
            return;
        }

        try {

            const permission =
                await Notification.requestPermission();

            if (permission !== "granted") {
                alert("Notification permission was not granted.");
                return;
            }

            const registration =
                await navigator.serviceWorker.ready;

            await registration.showNotification(
                "WAB Notifications Enabled",
                {
                    body: "Your phone can now receive WAB alerts.",
                    icon: "./icons/wab-icon.svg",
                    badge: "./icons/wab-icon.svg",
                    tag: "wab-welcome"
                }
            );

            alert("WAB notifications enabled successfully!");

        } catch (error) {

            console.error("Notification error:", error);

            alert("Notification setup failed. Check HTTPS and service worker registration.");
        }

    });
}
