// * O tipo unknown tem quase o mesmo comportamente que o any, entretanto, trabalha de forma mais segura. Vejamos o exemplo abaixo:
let x: unknown;

// eslint-disable-next-line
x = 'Aleatório';
x = 100;

const y = 10;

// * Ao tentarmos realizar a conta (x + y) abaixo diretamente, o TypeScript nos dá um aviso de que x é unknown. Ou seja, nos solicita uma verificação, ja que não pode nos garantir que a variável é o tipo correto.
if (typeof x === 'number') console.log(x + y);
