// * A herança de classe permite que toda as propriedades e métodos da nossa superclasse (ou classe pai), sejam herdadas pelas suas subclasses (ou classes filhas).
class Person {
	constructor(
		public name: string,
		public lastname: string,
		private age: number,
		protected cpf: string,
	) {}

	// Poderíamos chamar nosso método getAge em nossas subclasses normalmente, pois a propriedade privada age estaria sendo utilizada dentro do escopo da superclasse.
	getAge(): number {
		return this.age;
	}

	getCpf(): string {
		return this.cpf;
	}

	getFullName(): string {
		return this.name + ' ' + this.lastname;
	}
}

// * Podemos realizar a herança entre as classes através da palavra-chave extends
class Student extends Person {
	// Reutilizando um dos métodos da superclasse, seguindo um dos princípios do polimorfismo.
	getFullName(): string {
		return `Proveniente de aluno: ${this.name} ${this.lastname}`;
	}
}

class Client extends Person {
	getFullName(): string {
		return `Proveniente de cliente: ${this.name} ${this.lastname}`;
	}
}

const person = new Person('Matheus', 'Cerqueira', 23, '123.456.789-10');
const student = new Student('Felipe', 'Andrade', 32, '123.456.789-10');
const client = new Client('Carlos', 'Miguel', 19, '123.456.789-10');

console.log(person.getFullName());
console.log(student.getFullName());
console.log(client.getFullName());
