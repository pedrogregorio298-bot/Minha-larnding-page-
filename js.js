document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");

    // Função para esconder a mensagem com fade
    function hideStatus() {
        status.style.opacity = "1"; // garante que começa visível
        status.style.transition = "opacity 0.5s ease";
        status.style.opacity = "0";
        setTimeout(() => {
            status.textContent = "";
            status.classList.remove("success", "error");
            status.style.display = "none";
        }, 500); // meio segundo para o fade
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();

        // Limpa classes e estilos anteriores
        status.classList.remove("success", "error");
        status.style.display = "block";
        status.style.opacity = "1";

        if (!name || !email || !message) {
            status.textContent = "Por favor, preencha todos os campos.";
            status.classList.add("error");

            setTimeout(hideStatus, 5000);
            return;
        }

        status.textContent = "Enviando...";
        status.style.color = "#333";

        setTimeout(() => {
            status.textContent = "Mensagem enviada com sucesso!";
            status.classList.add("success");
            form.reset();

            setTimeout(hideStatus, 5000);
        }, 1500);
    });
});
