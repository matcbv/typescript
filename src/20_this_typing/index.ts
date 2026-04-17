// Para realizarmos a tipagem do this, devemos sempre especificá-la como a primeira tipagem da nossa função. Lembrando que o primeiro parâmetro será contado somente a partir do segundo valor.
export function thisFunction(
	this: Date, // * Tipagem do this.
	firstArg: string,
	secArg: number,
): void {
	console.log(this.toLocaleDateString()); // Conseguimos utilizar normalmente os métodos contidos em Date.
	console.log(firstArg);
	console.log(secArg);
}

// * Como alteramos sua tipagem, todas as chamadas da respectiva função devem especificar qual será o this. Para isso, devemos utilizar métodos como call() ou apply().
thisFunction.call(new Date(), 'Argumento aleatório', 23);
