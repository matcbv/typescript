// * Com o tipo void, declaramos que nossa função não terá retorno.
function noReturn(...args: string[]): void {
	console.log(args.join(' '));
}

const pessoa = {
	name: 'Matheus',
	lastname: 'Cerqueira',

	// * Também podemos realizar a tipagem de métodos.
	showFullName(): void {
		console.log(this.name + ' ' + this.lastname);
	},
};

noReturn('Mathes', 'Cerqueira');
pessoa.showFullName();
