let notas  = [7, 8, 9, 10, 6, 5, 4, 3, 2, 1];
let soma = 0;

for (let i = 0; i < notas.length; i++) {
    soma += notas[i];
}
console.log('Soma:', soma);
console.log('Média:', soma / notas.length);