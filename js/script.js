
// =================================
// V. ARCHIVE — JAVASCRIPT
// =================================

const welcomeScreen = document.getElementById("welcome-screen");
const journal = document.getElementById("journal");
const startButton = document.getElementById("start-button");

const pages = document.querySelectorAll(".page");
const navigationLinks = document.querySelectorAll(".nav-link");


// START BUTTON

startButton.addEventListener("click", () => {

    welcomeScreen.classList.add("hidden");
    journal.classList.remove("hidden");

    showPage("home");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// PAGE NAVIGATION

function showPage(pageName) {

    pages.forEach(page => {
        page.classList.remove("active-page");
    });

    const selectedPage = document.getElementById(pageName);

    if (!selectedPage) return;

    selectedPage.classList.add("active-page");

    navigationLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.dataset.page === pageName
        );

    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// ALL NAVIGATION BUTTONS AND CARDS

document.querySelectorAll("[data-page]").forEach(element => {

    element.addEventListener("click", () => {

        const destination = element.dataset.page;

        showPage(destination);

    });

});


// RETURN TO WELCOME SCREEN

function returnToWelcome() {

    journal.classList.add("hidden");
    welcomeScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// OPTIONAL: PRESS ESC TO RETURN HOME

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        if (!journal.classList.contains("hidden")) {
            showPage("home");
        }

    }

});
document.getElementById("welcome-button")
    .addEventListener("click", returnToWelcome);