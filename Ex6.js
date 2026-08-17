function inverterVetor(vetor) {
    let inicio = 0;
    let fim = vetor.length - 1;

    while (inicio < fim) {
        let temp = vetor[inicio];
        vetor[inicio] = vetor[fim];
        vetor[fim] = temp;
        inicio++;
        fim--;
    }
    return vetor;
}

let numeros = [1, 2, 3, 4, 5];
console.log('Vetor original:', numeros);
console.log('Vetor invertido:', inverterVetor(numeros));