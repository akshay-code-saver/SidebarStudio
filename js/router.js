async function loadPage(page) {

    const container = document.getElementById("page-container");

    try {

        const response = await fetch(`pages/${page}.html`);

        const html = await response.text();

        container.innerHTML = html;

    } catch (err) {

        container.innerHTML = `
            <h1>Oops!</h1>
            <p>Couldn't load ${page}.html</p>
        `;

    }

}

document.addEventListener("DOMContentLoaded", () => {

    loadPage("home");

});