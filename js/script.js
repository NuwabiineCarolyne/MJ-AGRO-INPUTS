document.addEventListener("DOMContentLoaded", function () {

    // Current year in footer
    document.querySelectorAll(".year").forEach(function (el) {
        el.textContent = new Date().getFullYear();
    });

    // ---------- 1. Mobile navigation ----------
    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuButton && navLinks) {
        menuButton.addEventListener("click", function () {
            navLinks.classList.toggle("open");
            const isOpen = navLinks.classList.contains("open");
            menuButton.setAttribute("aria-expanded", String(isOpen));
        });
    }

    // ---------- 2. Crop Advisor ----------
    const cropSelect = document.getElementById("cropSelect");
    const cropResult = document.getElementById("cropResult");
    const cropTitle = document.getElementById("cropTitle");
    const cropAdvice = document.getElementById("cropAdvice");
    const cropStatus = document.getElementById("cropStatus");

    if (cropSelect) {
        cropSelect.addEventListener("change", function () {
            const crop = cropSelect.value;
            if (crop === "") {
                cropResult.hidden = true;
                return;
            }

            let title = "";
            let advice = "";
            let statusText = "";
            let statusClass = "ok";

            if (crop === "maize") {
                title = "Maize recommendation";
                advice = "Use NPK at planting and Urea for top dressing. Watch for fall armyworm — keep a suitable insecticide ready. Clear weeds early with a selective or non-selective herbicide as advised.";
                statusText = "High demand season";
                statusClass = "high";
            } else if (crop === "beans") {
                title = "Beans recommendation";
                advice = "A balanced NPK supports good pod formation. Protect against aphids and fungal spots with the right insecticide and fungicide. Avoid excess nitrogen which can reduce yield.";
                statusText = "Good match";
                statusClass = "ok";
            } else if (crop === "vegetables") {
                title = "Vegetables recommendation";
                advice = "Tomatoes and cabbage need regular feeding and strong disease control. Mancozeb-type fungicides and careful insecticide use help. Always respect pre-harvest intervals.";
                statusText = "Handle with care";
                statusClass = "high";
            } else if (crop === "coffee") {
                title = "Coffee recommendation";
                advice = "Focus on canopy management and timely fungicide sprays against coffee leaf rust and berry disease. Use recommended fertilizers for mature trees and follow label rates strictly.";
                statusText = "Specialist advice available";
                statusClass = "ok";
            } else {
                title = "General advice";
                advice = "Visit the shop or message us with your crop and problem so we can recommend the right product.";
                statusText = "Ask us";
                statusClass = "ok";
            }

            cropTitle.textContent = title;
            cropAdvice.textContent = advice;
            cropStatus.textContent = statusText;
            cropStatus.className = "status " + statusClass;
            cropResult.hidden = false;
        });
    }

    // ---------- 3. Dosage Calculator ----------
    const productType = document.getElementById("productType");
    const fieldSize = document.getElementById("fieldSize");
    const calcResult = document.getElementById("calcResult");
    const calcError = document.getElementById("calcError");

    function updateDosage() {
        if (!productType || !fieldSize || !calcResult) return;
        const type = productType.value;
        const acres = Number(fieldSize.value);

        if (isNaN(acres) || acres <= 0) {
            calcError.textContent = "Please enter a valid field size greater than 0.";
            calcResult.textContent = "—";
            return;
        }
        calcError.textContent = "";

        let rate = 0;
        let unit = "";
        let label = "";

        if (type === "fertilizer") {
            rate = 50;
            unit = "kg";
            label = "fertilizer";
        } else if (type === "herbicide") {
            rate = 2;
            unit = "litres";
            label = "herbicide";
        } else if (type === "insecticide") {
            rate = 250;
            unit = "ml";
            label = "insecticide";
        }

        const total = rate * acres;
        calcResult.textContent = "Approximately " + total + " " + unit + " of " + label + " for " + acres + " acre(s). Confirm the exact rate on the product label or with our staff.";
    }

    if (productType && fieldSize) {
        productType.addEventListener("change", updateDosage);
        fieldSize.addEventListener("input", updateDosage);
        updateDosage();
    }

    // ---------- 4. Contact form → WhatsApp ----------
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const subject = document.getElementById("subject").value;
            const message = document.getElementById("message").value.trim();

            const nameError = document.getElementById("nameError");
            const phoneError = document.getElementById("phoneError");
            const messageError = document.getElementById("messageError");
            const feedback = document.getElementById("formFeedback");

            nameError.textContent = "";
            phoneError.textContent = "";
            messageError.textContent = "";

            let valid = true;
            if (name.length < 2) {
                nameError.textContent = "Please enter your name.";
                valid = false;
            }
            if (phone.length < 9) {
                phoneError.textContent = "Please enter a valid phone number.";
                valid = false;
            }
            if (message.length < 5) {
                messageError.textContent = "Please write a short message.";
                valid = false;
            }
            if (!valid) {
                feedback.textContent = "";
                return;
            }

            const shopNumber = "256700142073";
            const text =
                "Hello Mj Agro Inputs,%0A" +
                "Name: " + encodeURIComponent(name) + "%0A" +
                "Phone: " + encodeURIComponent(phone) + "%0A" +
                "Subject: " + encodeURIComponent(subject) + "%0A" +
                "Message: " + encodeURIComponent(message);

            feedback.textContent = "Opening WhatsApp with your message…";
            window.open("https://wa.me/" + shopNumber + "?text=" + text, "_blank");
        });
    }

    // ---------- 5. Product "Ask about this" buttons ----------
    document.querySelectorAll(".add-enquiry").forEach(function (button) {
        button.addEventListener("click", function () {
            const product = button.getAttribute("data-product");
            const shopNumber = "256700142073";
            const text = "Hello Mj Agro Inputs, I would like to ask about: " + product;
            window.open("https://wa.me/" + shopNumber + "?text=" + encodeURIComponent(text), "_blank");
        });
    });

    // ---------- 6. Product category filter ----------
    const filterButtons = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card");

    if (filterButtons.length && productCards.length) {
        filterButtons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                filterButtons.forEach(function (b) { b.classList.remove("active"); });
                btn.classList.add("active");
                const filter = btn.getAttribute("data-filter");

                productCards.forEach(function (card) {
                    const cat = card.getAttribute("data-category");
                    if (filter === "all" || cat === filter) {
                        card.classList.remove("hidden");
                    } else {
                        card.classList.add("hidden");
                    }
                });
            });
        });
    }

    // ---------- 7. FAQ accordion ----------
    const faqQuestions = document.querySelectorAll(".faq-question");
    if (faqQuestions.length) {
        faqQuestions.forEach(function (button) {
            button.addEventListener("click", function () {
                const item = button.parentElement;
                const isOpen = item.classList.contains("active");
                document.querySelectorAll(".faq-item").forEach(function (faq) {
                    faq.classList.remove("active");
                    const b = faq.querySelector(".faq-question");
                    if (b) b.setAttribute("aria-expanded", "false");
                });
                if (!isOpen) {
                    item.classList.add("active");
                    button.setAttribute("aria-expanded", "true");
                }
            });
        });
    }

});
