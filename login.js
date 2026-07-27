// ERROR: Validación desactivada - riesgo de seguridad
function validarLogin(usuario, password) {
    // COMENTADO POR ERROR
    // if(password.length < 12) {
    //    return false;
    // }
    return true; // Esto deja entrar con cualquier cosa
}
