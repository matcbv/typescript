// * Os getters e setters trabalham em cima do fundamento de encapsulamento na linguagem orientada a objetos. Através deles, conseguimos restringir o acesso e filtrar alterações a determinadas propriedades de nossa classe.
class Person {
	constructor(
		public name: string,
		public lastname: string,
		private age: number,
		// * Por padrão, colocamos um underline ao início do nome de nossa propriedade original, para diferenciar de nossas funções getter e setter.
		private _cpf: string,
	) {}

	// * Para criarmos um getter, utilizamos a palavra-chave get:
	get cpf(): string {
		return this._cpf.replace(/\D/g, '');
	}

	// * Para criarmos um setter, utilizamos a palavra-chave set:
	set cpf(valor: string) {
		// ! this.cpf = valor # Isso levantaria um erro de recursão causado pela chamada infinita do setter cpf.
		this._cpf = valor;
	}
}

const person = new Person('Matheus', 'Cerqueira', 23, '123.456.789-10');
// * Os getters e setters são tratados como propriedades:
person.cpf = '109.876.543-21';
