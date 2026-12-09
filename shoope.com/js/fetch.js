/* fetch navbar */
const btn = document.querySelector(".btn-setting");
const value = document.querySelector(".value");

fetch("./componen/navbar.html")
    .then(response => response.text())
    .then(data => {
        document.querySelector(".value").innerHTML = data;
    });

/* fetch navbar */

// fetch footer

const valueFooter = document.querySelector(".value-footer");

fetch("./componen/fotter.html")
    .then(response => response.text())
    .then(data => {
        valueFooter.innerHTML = data;
    });

