let temperaturas = [25, 30, 28, 32, 27, 29, 31, 26, 33, 24];
let maior = temperaturas[0];
let menor = temperaturas[0];

for (let i = 1; i < temperaturas.length; i++) {
    if (temperaturas[i] > maior) {
        maior = temperaturas[i];
    }
    if (temperaturas[i] < menor) {
        menor = temperaturas[i];
    }
}

console.log('Maior temperatura:', maior);
console.log('Menor temperatura:', menor);