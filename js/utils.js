export function secureRandom(min, max){
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return min + (arr[0] % (max - min));
}

export function copyToClipboard(text){
    navigator.clipboard.writeText(text);
}