function buscar(vetor, vetor) {
    for (let i = 0; i < vetor.length; i++) {
        if (vetor[i] === vetor) {
            return i;
        }
    }
    return -1;
}

console.log(buscar([1, 2, 3, 4, 5], 3)); // Saída: 2 S