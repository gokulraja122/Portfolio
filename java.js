// Typing Effect
const texts = ["AI Graduate", "Python Programmer", "Aspiring Software developer"];
let index = 0;
let char = 0;

function type() {
    if (char < texts[index].length) {
        document.querySelector(".typing").textContent += texts[index][char];
        char++;
        setTimeout(type, 100);
    } else {
        setTimeout(erase, 1500);
    }
}

function erase() {
    if (char > 0) {
        document.querySelector(".typing").textContent =
            texts[index].substring(0, char - 1);
        char--;
        setTimeout(erase, 50);
    } else {
        index = (index + 1) % texts.length;
        setTimeout(type, 500);
    }
}
type();

// Smooth scroll
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Scroll reveal
window.addEventListener("scroll", () => {
    document.querySelectorAll(".reveal").forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
});
