function contarOcorrencias(vetor, valorProcurando) {
    let contador = 0;

    for (let i = 0; i < vetor.length; i++) {
        if (vetor[i] === valorProcurando) {
            contador++;
        }
    }
    return contador;
}

let numeros = [1, 2, 3, 4, 5, 3, 2, 1, 3];
let valor = 3;

let quantidade = contarOcorrencias(numeros, valor);
console.log(`O valor ${valor} ocorre ${quantidade} vezes no vetor.`);