import { secureRandom } from './utils.js';

const CHARSERTS = {
    lower: 'abcdefghijklmnopqrstuvwxyz',
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    number: '0123456789',
    symbol: '!@#$%^&*()_+[]{}|;:,.<>?/~`-='
};

export function generatePassword(length, options) {
    let charset = ""

    Object.keys(options).forEach(key => {
        if (options[key]) charset += CHARSERTS[key];
    });

    if (!charset) throw new Error("Selecione ao menos uma opção de conjunto de caracteres.");
    let password = "";
    for (let i = 0; i < length; i++) {
        password += charset[
            secureRandom(0, charset.length - 1)
        ];
    }
    return password;
}
