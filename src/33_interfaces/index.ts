// * Interfaces tem o funcionamento semelhante a type alias, entretando, tendo seu foco em objetos e contratos. Suas estruturas são composta por moldes de objetos. Já type alias é mais genérico, podendo representar valores primitivos, por exemplo.
interface PropertiesInterface {
	name: string;
	lastname: string;
}

// * A principal diferença das interfaces, é o suporte a declaration merging. Onde duas declarações de mesmo nome se fundem.
interface PropertiesInterface {
	age: number;
}

interface MethodsInterface {
	fullName(): string;
}

// * Interfaces não conseguem utilizar sinal de atribuição para união ou interseção entre elas. Para isso, utilizamos a palavra-chave extends:
// ! interface FullInterface = PropertiesInterface & MethodsInterface; # Erro!
interface FullInterface extends PropertiesInterface, MethodsInterface {}

// * A maneira de implementarmos as interfaces será como nos type alias:
class Person implements FullInterface {
	constructor(
		public name: string,
		public lastname: string,
		public age: number,
	) {}

	fullName(): string {
		return this.name + ' ' + this.lastname;
	}
}

const person = new Person('Matheus', 'Cerqueira', 23);
console.log(person.fullName());
