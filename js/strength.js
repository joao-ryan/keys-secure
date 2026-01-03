export function calculateStrength(password) {
    let score = 0;

    if (password.length >= 12) score ++;
    if (/[a-z]/.test(password)) score ++;
    if (/[A-Z]/.test(password)) score ++;
    if (/[0-9]/.test(password)) score ++;
    if (/[^A-Za-z0-9]/.test(password)) score ++;
    return score; // Score de 0 a 5
}