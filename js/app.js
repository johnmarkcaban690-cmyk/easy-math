
document.addEventListener("DOMContentLoaded", () => {
    const navButtons = document.querySelectorAll("[data-page]");
    const goButtons = document.querySelectorAll("[data-go]");
    const pages = document.querySelectorAll(".page");
    const sidebar = document.querySelector(".sidebar");
    const menuToggle = document.getElementById("menu-toggle");
    const pageTitle = document.getElementById("page-title");

    function showPage(pageName) {
        pages.forEach(page => {
            page.classList.toggle("active", page.id === pageName);
        });

        navButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.page === pageName
            );
        });

        if (pageTitle) {
            const selectedButton = document.querySelector(
                `[data-page="${pageName}"]`
            );

            pageTitle.textContent = selectedButton
                ? selectedButton.textContent.trim()
                : pageName.charAt(0).toUpperCase() + pageName.slice(1);
        }

        if (sidebar) sidebar.classList.remove("show");

        window.scrollTo({ top: 0, behavior: "smooth" });

        if (window.Progress) {
            Progress.updateDashboard();
        }
    }

    navButtons.forEach(button => {
        button.addEventListener("click", () => {
            showPage(button.dataset.page);
        });
    });

    goButtons.forEach(button => {
        button.addEventListener("click", () => {
            showPage(button.dataset.go);
        });
    });

    if (menuToggle && sidebar) {
        menuToggle.addEventListener("click", () => {
            sidebar.classList.toggle("show");
        });
    }

    showPage("dashboard");
});
