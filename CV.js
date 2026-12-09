// Recuperer le boutton
const themeBtn= 
document.getElementById("themeBtn");

// Detecter le clic
themeBtn.addEventListener("click", function() {

    // Changer le theme
document.body.classList.toggle("light-mode");

// Verfier le theme actuel
if
(document.body.classList.contains("light-mode")){

    // Afficher le mode nuit
    themeBtn.textContent="Mode nuit";
}else{

    // Afficher le mode clair
    themeBtn.textContent="Mode clair";
}
})