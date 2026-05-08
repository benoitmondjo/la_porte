

function isValideEmail(email: string): Boolean{


    email = email.trim();

    // Expression régulière pour vérifier l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Vérification email vide
    if (email === "") {
        return false;
    }

    // Vérification format email
    if (!emailRegex.test(email)) {
        return false;
    }

    return true;

}


function isValidPassword(password: string): Boolean {

    password = password.trim();

    // Vérification mot de passe vide
    if (password === "") {
        return false;
    }

    // Vérification longueur mot de passe
    if (password.length < 8) {
        return false;
    }

    return true;
}
export {isValidPassword, isValideEmail};