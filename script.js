document.addEventListener("DOMContentLoaded", function () {
    const whatsappButton = document.getElementById("whatsapp-btn");
    const contactForm = document.getElementById("contact-form");

    if (whatsappButton) {
        whatsappButton.addEventListener("click", openWhatsApp);
    }

    if (contactForm) {
        contactForm.addEventListener("submit", handleSubmit);
    }
});

function openWhatsApp() {
    window.open("https://wa.me/243813732058", "_blank");
}

function handleSubmit(event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const msg = document.getElementById("msg").value.trim();

    if (!nom || !email || !msg) {
        alert("Veuillez remplir tous les champs du formulaire.");
        return;
    }

    alert(`Merci ${nom}, votre demande a été envoyée !`);
    event.target.reset();
}
