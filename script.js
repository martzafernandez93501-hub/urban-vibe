
// MENU RESPONSIVE

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});


// CERRAR MENU AL SELECCIONAR UNA OPCION

const menuItems = document.querySelectorAll(".nav-links a");

menuItems.forEach(item => {
    item.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


// REGISTRO DE CORREO ELECTRONICO

const newsletterForm = document.getElementById("newsletter-form");
const emailInput = document.getElementById("email");
const message = document.getElementById("message");

newsletterForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = emailInput.value.trim();

    if (email === "") {
        message.textContent = "Por favor, escribe tu correo electrónico.";
        return;
    }

    message.textContent =
        "¡Gracias por registrarte! Bienvenido a URBAN VIBE.";

    newsletterForm.reset();

});


// AÑO AUTOMATICO EN EL FOOTER

document.getElementById("year").textContent =
    new Date().getFullYear();
// Proyecto de tienda de moda juvenil URBAN VIBE
