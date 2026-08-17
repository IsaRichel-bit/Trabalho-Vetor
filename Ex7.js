// Exercício 7: inserir elemento
function inserir(vetor, posicao, valor) {
  if (posicao < 0 || posicao > vetor.length) {
    return;
  }

  for (let i = vetor.length; i > posicao; i--) {
    vetor[i] = vetor[i - 1];
  }

  vetor[posicao] = valor;
}

let vetorInsercao = [10, 20, 30, 40];
inserir(vetorInsercao, 2, 25);
console.log(vetorInsercao);


// Exercício 7: remover elemento
function remover(vetor, posicao) {
  if (posicao < 0 || posicao >= vetor.length) {
    return;
  }

  for (let i = posicao; i < vetor.length - 1; i++) {
    vetor[i] = vetor[i + 1];
  }

  vetor.length--;
}

let vetorRemocao = [10, 20, 30, 40, 50];
remover(vetorRemocao, 2);
console.log(vetorRemocao);