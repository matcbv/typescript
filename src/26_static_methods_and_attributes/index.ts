class Person {
	// Métodos e propriedades estáticos só podem ser acessados via classe, e não por suas instâncias.
	static defaultAge = 0;
	static defaultCpf = '000.000.000-00';

	constructor(
		public name: string,
		public lastname: string,
		private age: number,
		private _cpf: string,
	) {}

	static createPerson(name: string, lastname: string): Person {
		// * Nos métodos estáticos, o this se refere a classe que invocou o método. Portanto, no escopo deles, o this também pode acessar propriedades estáticas.
		console.log(this.defaultAge, this.defaultCpf);
		return new Person(name, lastname, Person.defaultAge, Person.defaultCpf);
	}
}

const firstPerson = new Person('Matheus', 'Cerqueira', 23, '123.456.789-10');
// ! firstPerson.createPerson() # Erro!
const secondPerson = Person.createPerson('Matheus', 'Cerqueira');
console.log(firstPerson);
console.log(secondPerson);
// Também podemos acessar as propriedades diretamente:
console.log(Person.defaultAge);
