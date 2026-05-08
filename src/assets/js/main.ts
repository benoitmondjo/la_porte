import { isValideEmail, isValidPassword } from './fonctions';

const form = document.getElementById("loginForm") as HTMLFormElement;
const emailInput = document.getElementById("email") as HTMLInputElement;
const passwordInput = document.getElementById("password") as HTMLInputElement;
const errorMessage = document.getElementById("errorMessage") as HTMLParagraphElement;


// Fonction pour masquer le message d'erreur
function hideError(): void {
    errorMessage.textContent = "";
    errorMessage.classList.remove("message-visible");
}

// Masquer l'erreur au clic dans un champ
emailInput.addEventListener("focus", hideError);
passwordInput.addEventListener("focus", hideError);



form.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();


    if(!isValideEmail(email)){
        errorMessage.classList.add("message-visible");
        errorMessage.textContent = "Adresse e-mail invalide.";
        return ;
    }

    if(!isValidPassword(password)){
        errorMessage.classList.add("message-visible");
        errorMessage.textContent = "Le mot de passe doit contenir au moins 8 caractères.";
        return ;
    }   

    // Tout est correct
    errorMessage.textContent = "";
    errorMessage.classList.remove("message-visible");

    emailInput.value = ""
    passwordInput.value = ""

    form.style.backgroundColor = "#a7ff3342"
});