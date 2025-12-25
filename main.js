// Select elements
const pageTurnBtn = document.querySelectorAll(".nextprev-btn");
const pages = document.querySelectorAll(".book-page.page-right");
const contactMeBtn = document.querySelector(".btn.contact-me");
const backProfileButton = document.querySelector(".back-profile");
const coverRight = document.querySelector(".cover.cover-right");
const pageLeft = document.querySelector(".book-page.page-left");

let totalPages = pages.length;
let pageNumber = totalPages - 1; // start from last page for reverse animation

// Helper to reset pageNumber
function resetPageNumber() {
    pageNumber = totalPages - 1;
}

// ==========================
// Page turn buttons
// ==========================
pageTurnBtn.forEach((el, index) => {
    el.onclick = () => {
        const pageTurnId = el.getAttribute("data-page");
        const pageTurn = document.getElementById(pageTurnId);

        if (pageTurn.classList.contains("turn")) {
            pageTurn.classList.remove("turn");
            setTimeout(() => {
                pageTurn.style.zIndex = 20 - index;
            }, 500);
        } else {
            pageTurn.classList.add("turn");
            setTimeout(() => {
                pageTurn.style.zIndex = 20 + index;
            }, 500);
        }
    };
});

// ==========================
// Contact Me button animation
// ==========================
contactMeBtn.onclick = () => {
    pages.forEach((page, index) => {
        setTimeout(() => {
            page.classList.add("turn");
            setTimeout(() => {
                page.style.zIndex = 20 + index;
            }, 500);
        }, (index + 1) * 200 + 100);
    });
};


// ==========================
// Contact Form Submit Message
// ==========================
const contactForm = document.getElementById("contactForm");
const successMsg = document.getElementById("successMsg");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault(); // page reload stop
    successMsg.style.display = "block"; // show success message
    contactForm.reset(); // clear form
});


// ==========================
// Back Profile button animation
// ==========================
backProfileButton.onclick = () => {
    resetPageNumber();
    pages.forEach((_, index) => {
        setTimeout(() => {
            pages[pageNumber].classList.remove("turn");
            pages[pageNumber].style.zIndex = 10 + index;
            pageNumber--;
        }, (index + 1) * 200 + 100);
    });
};

// ==========================
// Initial load animation
// ==========================
window.addEventListener("load", () => {
    // Animate cover
    setTimeout(() => coverRight.classList.add("turn"), 2100);
    setTimeout(() => coverRight.style.zIndex = -1, 2800);
    setTimeout(() => pageLeft.style.zIndex = 20, 3200);

    // Animate pages opening from cover
    resetPageNumber();
    pages.forEach((_, index) => {
        setTimeout(() => {
            pages[pageNumber].classList.remove("turn");
            pages[pageNumber].style.zIndex = 10 + index;
            pageNumber--;
        }, (index + 1) * 200 + 2100);
    });
});
