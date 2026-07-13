document.addEventListener("DOMContentLoaded", () => {
    
    // 1. INTERACTIVIDAD DE TARJETAS DESPLEGABLES (COMBOS)
    const toggleButtons = document.querySelectorAll(".toggle-details-btn");

    toggleButtons.forEach(button => {
        button.addEventListener("click", () => {
            const card = button.closest(".combo-card");
            const btnText = button.querySelector("span");

            // Alternar estado activo en la tarjeta
            card.classList.toggle("active");

            // Modificar la semántica del botón sutilmente
            if (card.classList.contains("active")) {
                btnText.textContent = "Ocultar detalles";
            } else {
                btnText.textContent = "Ver detalles";
            }
        });
    });

    // 2. SCROLL REVEAL (Animación elegante al deslizar)
    // Seleccionamos las tarjetas, contenedores de menú e info boxes
    const interactiveElements = document.querySelectorAll(".combo-card, .menu-container, .info-box");
    
    // Añadimos la clase base de revelación
    interactiveElements.forEach(el => {
        el.classList.add("reveal");
    });

    const checkReveal = () => {
        const triggerPoint = window.innerHeight * 0.88;

        interactiveElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;

            if (elementTop < triggerPoint) {
                el.classList.add("visible");
            }
        });
    };

    // Escuchar el evento de scroll y lanzar validación inicial
    window.addEventListener("scroll", checkReveal);
    checkReveal();
});