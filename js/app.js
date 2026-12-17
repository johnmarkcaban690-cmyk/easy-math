
document.addEventListener("DOMContentLoaded", () => {
    const navButtons = document.querySelectorAll("[data-page]");
    const pages = document.querySelectorAll(".page");
    const menuToggle = document.getElementById("menu-toggle");
    const sidebar = document.querySelector(".sidebar");

    // PAGE NAVIGATION
    function showPage(pageName) {
        pages.forEach(page => {
            page.classList.remove("active");
        });

        const selectedPage = document.getElementById(pageName);

        if (selectedPage) {
            selectedPage.classList.add("active");
        }

        navButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.page === pageName
            );
        });

        // Close sidebar on mobile after selecting a page
        if (sidebar) {
            sidebar.classList.remove("show");
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    navButtons.forEach(button => {
        button.addEventListener("click", () => {
            showPage(button.dataset.page);
        });
    });

    // MOBILE MENU
    if (menuToggle && sidebar) {
        menuToggle.addEventListener("click", () => {
            sidebar.classList.toggle("show");
        });
    }

    // INITIAL PAGE
    showPage("dashboard");

    // UPDATE DASHBOARD STATISTICS
    if (window.Progress) {
        Progress.updateDashboard();
    }
});
