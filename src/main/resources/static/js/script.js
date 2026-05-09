document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll(".section");

    const handleScroll = () => {
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const isVisible = rect.top < (window.innerHeight / 1.2);

            if (isVisible) {
                section.style.opacity = "1";
                section.style.transform = "translateY(0)";
            }
        });
    };

    // Rodar ao scroll e ao carregar
    window.addEventListener("scroll", handleScroll);
    handleScroll();
});