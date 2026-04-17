// * Quando terceirizamos uma validação para uma função, o TypeScript não realiza a implementação da semântica feita pela função. O retorno dela passa a ser somente um valor puro. Nesses casso, torna-se necessário a aplicação do type predicate.
function isNumber(value: unknown): value is number {
	// * Com value is number, informamos ao TypeScript: Se o retorno da função for true, o tipo de value é number.
	return typeof value === 'number';
}

function sumValues<T>(...values: T[]): number {
	const sum = values.reduce((sum, value) => {
		// Realizando narrowing abaixo, estamos afirmando que iremos realizar somas de apenas números:
		if (isNumber(value)) return sum + value;
		return sum;
	}, 0);

	return sum;
}

console.log(sumValues(1, 2, 3));
/*
    No caso abaixo, não é possível passarmos uma string em meio a números. O que ocorre é:

    * 1° - O TypeScript infere o tipo de T como number | string.
    * 2° - Ao chamarmos isNumber(value), value possuiria o tipo T (number | string).
    * 3° - Como realizamos o narrowing afirmando que só iremos trabalhar com números, o TypeScript tenta estreitar o tipo para number.
    * 4° - Entretanto, o TypeScript precisa garantir que o narrowing seja válido para o tipo genérico T. Como T pode ser string, não é seguro estreitar para number, gerando o erro.
*/
console.log(sumValues(1, 2, 'a', 4));

// * Passando apenas string, o erro não ocorre, pois com T sendo apenas string, acaba não entrando no narrowing (if (isNumber(value))), onde o problema ocorre.
console.log(sumValues('a', 'b', 'c'));
