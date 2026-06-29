document.querySelectorAll(".nav-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".nav-btn")
            .forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const page = button.dataset.page;

        if(page){

            loadPage(page);

        }

    });

});