async function loadPage(page) {

    const container = document.getElementById("page-container");

    try {

        const response = await fetch(`pages/${page}.html`);

        const html = await response.text();

        container.innerHTML = html;

        if(page==="home"){

    const script=document.createElement("script");

    script.src="js/home.js?"+Date.now();

    document.body.appendChild(script);

}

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