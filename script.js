// Altere este endereço para o e-mail em que pretende receber as mensagens.
const CONTACT_EMAIL = "seuemail@exemplo.com";

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");
const currentYear = document.querySelector("#current-year");

// Atualiza o ano do rodapé automaticamente.
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// Abre e fecha o menu de navegação em ecrãs pequenos.
if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menu" : "Fechar menu");
        mainNav.classList.toggle("is-open", !isExpanded);
    });

    mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menu");
            mainNav.classList.remove("is-open");
        });
    });
}

// Prepara uma mensagem no programa de e-mail padrão do visitante.
// Este formulário não envia dados para um servidor.
if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (CONTACT_EMAIL === "seuemail@exemplo.com") {
            formFeedback.textContent = "Configure o seu endereço de e-mail no ficheiro script.js antes de utilizar o formulário.";
            return;
        }

        const formData = new FormData(contactForm);
        const nome = formData.get("nome").toString().trim();
        const email = formData.get("email").toString().trim();
        const telefone = formData.get("telefone").toString().trim() || "Não informado";
        const mensagem = formData.get("mensagem").toString().trim();

        const subject = encodeURIComponent(`Contato pelo portfólio: ${nome}`);
        const body = encodeURIComponent(
            `Nome: ${nome}\nE-mail: ${email}\nTelefone: ${telefone}\n\nMensagem:\n${mensagem}`
        );

        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        formFeedback.textContent = "O seu programa de e-mail deverá abrir com a mensagem preparada.";
    });
}
