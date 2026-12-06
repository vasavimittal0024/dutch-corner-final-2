// Dutch Corner - script.js
// This file runs on every page, so we check that an element exists before using it.

// ---------- Part 1: Mobile menu toggle ----------
const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

menuButton.addEventListener("click", function () {
    // Adds the class "open" if missing, removes it if present
    navLinks.classList.toggle("open");
});


// ---------- Part 2: Testimonial slider (home page only) ----------
const quoteText = document.getElementById("quote-text");
const quoteName = document.getElementById("quote-name");
const nextButton = document.getElementById("next-button");

if (quoteText !== null) {
    const testimonials = [
        {
            quote: "Ordered from Dutch Corner, and the waffles were amazing! Crispy, warm, and loaded with chocolate. Great packaging and quick delivery. Definitely my new favorite for dessert!",
            name: "Mubeeen"
        },
        {
            quote: "Just tried Dutch Corner, and it was fantastic! The waffles were perfectly crispy, and the toppings were spot on. Delivery was quick, and everything arrived fresh. Highly recommend for dessert lovers!",
            name: "Swathi"
        },
        {
            quote: "Dutch Corner nailed it! The waffles were warm, crispy, and full of flavor. Delivery was fast, and the packaging kept everything intact. Can't wait to order again!",
            name: "Deepak"
        },
        {
            quote: "Ordered from Dutch Corner, and it was a treat! The waffles were delicious and arrived fresh. Great service and perfect for satisfying sweet cravings!",
            name: "Ayesha"
        }
    ];

    let currentIndex = 0;

    // Shows the testimonial at the current index
    function showTestimonial() {
        quoteText.textContent = testimonials[currentIndex].quote;
        quoteName.textContent = `- ${testimonials[currentIndex].name}`;
    }

    // Moves to the next one. The % makes it go back to 0 after the last one.
    function nextTestimonial() {
        currentIndex = (currentIndex + 1) % testimonials.length;
        showTestimonial();
    }

    // Changes automatically every 5 seconds
    setInterval(nextTestimonial, 5000);

    // Also changes when the Next button is clicked
    nextButton.addEventListener("click", nextTestimonial);
}


// ---------- Part 3: Contact form check (contact page only) ----------
const checkButton = document.getElementById("check-button");

if (checkButton !== null) {
    const contactForm = document.getElementById("contact-form");
    const sendLink = document.getElementById("send-link");
    const formMessage = document.getElementById("form-message");
    const radioButtons = document.querySelectorAll(".radio-input");

    // Replaces characters that would break a WhatsApp link
    function cleanText(text) {
        let result = "";
        for (const letter of text) {
            if (letter === "&" || letter === "#" || letter === "?" || letter === "%" || letter === "+") {
                result += " ";
            } else {
                result += letter;
            }
        }
        return result;
    }

    // Hides the send link again if the person changes anything
    function resetCheck() {
        sendLink.classList.add("hidden");
        formMessage.textContent = "";
    }

    contactForm.addEventListener("keydown", resetCheck);
    for (const radio of radioButtons) {
        radio.addEventListener("click", resetCheck);
    }

    checkButton.addEventListener("click", function () {
        const nameValue = document.getElementById("name").value.trim();
        const messageValue = document.getElementById("message").value.trim();
        let topic = "";
        let errorText = "";

        // Find which radio button is chosen
        for (const radio of radioButtons) {
            if (radio.checked) {
                topic = radio.value;
            }
        }

        if (nameValue.length < 2) {
            errorText = "Please enter your name (at least 2 letters).";
        } else if (topic === "") {
            errorText = "Please choose what your inquiry is about.";
        } else if (messageValue.length < 5) {
            errorText = "Please write a short message (at least 5 characters).";
        }

        if (errorText !== "") {
            // Something is wrong: show the error and keep the send link hidden
            formMessage.textContent = errorText;
            formMessage.classList.remove("success");
            formMessage.classList.add("error");
            sendLink.classList.add("hidden");
        } else {
            // All good: build the WhatsApp link and show it
            const fullMessage = `Hi Dutch Corner! I am ${nameValue}. Topic: ${topic}. ${messageValue}`;
            sendLink.setAttribute("href", "https://wa.me/919740511820?text=" + cleanText(fullMessage));
            formMessage.textContent = "Your details look good. Now press Send on WhatsApp.";
            formMessage.classList.remove("error");
            formMessage.classList.add("success");
            sendLink.classList.remove("hidden");
        }
    });
}
