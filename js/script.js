function navigate(page) {
    window.location.href = page;
}

document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Gracias por contactarnos. Nos comunicaremos a la brevedad.");
    this.reset();
});

function reveal() {
    let reveals = document.querySelectorAll(".reveal");

    reveals.forEach((el) => {
        let windowHeight = window.innerHeight;
        let elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);