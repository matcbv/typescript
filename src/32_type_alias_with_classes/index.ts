// * Não é possível utilizarmos modificadores de acesso em type alias. Todas serão sempre public por padrão.
type PersonType = {
	name: string;
	lastname: string;
	fullName(): string;
};

// * Ao implementarmos type alias em classes, utilizamos a palavra-chave implements:
class Person implements PersonType {
	constructor(
		// * Também não é possível restringirmos o acesso das propriedades contido no tipo implementado.
		public name: string,
		public lastname: string,
	) {}

	fullName(): string {
		return this.name + ' ' + this.lastname;
	}
}

const person = new Person('Matheus', 'Cerqueira');
console.log(person.fullName());
