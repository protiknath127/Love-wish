/* ==============================
   1. GET WEBSITE ELEMENTS
============================== */

const pages = document.querySelectorAll(".page");

const progressDots = document.querySelectorAll(".progress-dot");

const nextButtons = document.querySelectorAll("[data-next]");

const restartButton = document.querySelector("[data-restart]");


/* ==============================
   2. WEBSITE SETTINGS
============================== */

let currentPage = 0;

let isTransitioning = false;

const transitionDuration = 550;


/* ==============================
   3. SHOW A DIFFERENT PAGE
============================== */

function showPage(pageId) {

    // Don't allow multiple clicks during a transition
    if (isTransitioning) {
        return;
    }

    // Find the requested page
    const nextPage = document.getElementById(pageId);

    // Check whether the page exists
    if (!nextPage) {
        console.error("Page not found:", pageId);
        return;
    }

    // Find its position in the pages collection
    const nextIndex = Array.from(pages).indexOf(nextPage);

    if (nextIndex === -1 || nextIndex === currentPage) {
        return;
    }

    isTransitioning = true;

    // Remove active class from current page
    pages[currentPage].classList.remove("active");
    pages[currentPage].setAttribute("aria-hidden", "true");

    // Activate the next page
    nextPage.classList.add("active");
    nextPage.setAttribute("aria-hidden", "false");

    // Update progress indicators
    progressDots.forEach((dot, index) => {

        if (index === nextIndex) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }

    });

    // Save the current page number
    currentPage = nextIndex;

    // Allow another transition after the animation
    setTimeout(() => {

        isTransitioning = false;

    }, transitionDuration);

}


/* ==============================
   4. NEXT PAGE BUTTONS
============================== */

nextButtons.forEach(button => {

    button.addEventListener("click", () => {

        const nextPageId = button.dataset.next;

        showPage(nextPageId);

    });

});


/* ==============================
   5. RESTART BUTTON
============================== */

restartButton.addEventListener("click", () => {

    showPage("welcome");

});
