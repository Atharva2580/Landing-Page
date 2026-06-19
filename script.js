const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.getElementById("cta-btn").addEventListener("click", () => {
    alert("Welcome! Let's start building.");
});

const contactForm = document.querySelector(".contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (window.location.protocol === "file:") {
            alert("Please run the project through the local server (npm start) and open http://localhost:3000. The form cannot submit from a file:// page.");
            return;
        }

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const project = document.getElementById("project").value.trim();

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, project }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Submission failed.");
            }

            alert("Your request has been submitted successfully!!!");
            contactForm.reset();
        } catch (error) {
            alert(`Error submitting form: ${error.message}. Make sure the server is running and MongoDB is reachable.`);
        }
    });
}