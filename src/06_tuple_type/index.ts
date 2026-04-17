// * Em TypeScript, é possível criarmos tuplas. Elas são criadas através de colchetes, onde cada um de seus itens é um tipo do respectivo valor a ser adicionado. Diferente de linguagens como Python, as tuplas em TypeScript são mutáveis, podendo ter os valores de seus índices existentes alterados, porém não criar novos.

const clientDataOne: [number, string] = [23, 'Matheus'];
// * Ainda que não possamos adicionar ou remover índices, métodos como pop e push ainda funcionam. Para evitarmos isso, podemos utilizar a palavra-chave readonly.
const clientDataTwo: readonly [number, string] = [23, 'Carlos'];
const clientDataThree: [number, string, string?] = [23, 'Lucas']; // Também é possível passarmos valores opcionais.
// Abaixo, a terceira opção tem um rest operator que irá receber quantos elementos a mais forem passados, desde que sejam strings.
const clientDataFour: [number, string, ...string[]] = [
	23,
	'Matheus',
	'Cerqueira',
	'Baião',
];

clientDataOne[0] = 24;
// ! clientDataOne[2] = 'Cerqueira'; # Erro!

clientDataThree[2] = 'Viana';

console.log(clientDataOne);
console.log(clientDataTwo);
console.log(clientDataThree);
console.log(clientDataFour);
