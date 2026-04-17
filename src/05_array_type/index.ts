// * É possível especificarmos um array por dois meios diferentes:

// * Array<type>:
function multiplyValues(values: Array<number>): number {
	return values.reduce((prev, curr) => prev * curr, 1);
}

// * type[]:
function concatStrings(strings: string[]): string {
	return strings.join('');
}

// * Podemos especificar também o retorno como um array:
function toUpperCase(strings: string[]): string[] {
	return strings.map((s) => s.toUpperCase());
}

console.log(multiplyValues([1, 2, 3]));
console.log(concatStrings(['a', 'b', 'c']));
console.log(toUpperCase(['a', 'b', 'c']));
