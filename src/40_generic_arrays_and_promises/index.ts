// * No TypeScript, arrays e promises são generics:
const numericArray: Array<number> = [1, 2, 3, 4, 5]; // Sua estrutura é Array<T>
console.log(numericArray);
// Obs.: type[] é apenas um sugar syntax para Array<type>.

// Nossa promise abaixo, é inferida como Promise<number>:
async function promiseAsync() {
	return 1;
}

promiseAsync().then((res) => console.log(res));

/*
    * Há casos que a inferência não irá funcionar em nossas promises. Criando uma promise, nossos parâmetros resolve e reject tem a seguinte estrutura: (value: unknown) => void.

    * Com isso, o valor passado a elas será inferido como unknown, sendo necessário o especificarmos. Podemos realizar a tipagem de nossa Promise de duas maneiras
*/

// * 1° Forma - Como retorno da função:
// Nesse caso, entra o contextual typing, onde o TypeScript sabe que a função precisa retornar Promise<number>, então deduz que o <T> do valor final também é number. Tem o mesmo resultado de aplicarmos diretamente na promise, entretanto, a inferência flui de fora pra dentro.
function toResolve(): Promise<number> {
	// * 2° Forma - Diretamente em nossa promise:
	return new Promise<number>((resolve) =>
		setTimeout(() => {
			resolve(1);
		}, 1000),
	);
}

toResolve().then((value) => console.log(value + 1));
