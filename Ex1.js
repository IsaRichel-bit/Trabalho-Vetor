const readline = require('readline-sync');

let vetor = [];

for (let i = 0; i < 10; i++) {
    vetor.push(Number(readline.question(`Digite o ${i + 1}º número: `)));
}

console.log(vetor);