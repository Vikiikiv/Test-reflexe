const slider = document.getElementById("posuvnik");
const hodnota = document.getElementById("hodnota");
const email1 = document.getElementById("email1");
const email2 = document.getElementById("email2");
const varovani = document.getElementById("varovani");

slider.addEventListener("input", () => {
    hodnota.textContent = slider.value;
});

document.getElementById("email2").addEventListener("input", () => {
    if (email1.value !== email2.value) {
        email2.setCustomValidity("Emaily se neshodují");
    } else {
        email2.setCustomValidity("");
    }
});
