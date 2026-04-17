// * Para indicarmos que certo valor pode possuir mais de um tipo, utilizamos o union operator (|).
function sumOrConcat(a: number | string, b: number | string): number | string {
	if (typeof a === 'number' && typeof b === 'number') return a + b;
	return `${a}${b}`;
}

console.log(sumOrConcat(10, '20'));
