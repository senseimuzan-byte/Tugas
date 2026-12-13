const navbar = document.querySelector(".value");
const body = document.body;
let lastScroll = window.scrollY;
const atas = "scroll atas"
const bawah = "scroll bawah"

window.addEventListener("scroll", () => {
    if (window.scrollY >= 100) {
        navbar.classList.add("hidden");
    }
    else if (window.scrollY <= 50) {
        navbar.classList.remove("hidden");
        navbar.classList.add("show");
    }


    let currentScroll = window.scrollY;

    if (currentScroll > lastScroll) {
        navbar.classList.remove("show");
        navbar.classList.add("hidden")

    } else if (lastScroll > currentScroll) {

        navbar.classList.remove("hidden");
        navbar.classList.add("show");
    }
    lastScroll = currentScroll;

})
