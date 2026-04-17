class Person {
	constructor(
		public name: string,
		public lastname: string,
		private age: number,
		protected cpf: string,
	) {}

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

class Student extends Person {
	constructor(
		name: string,
		lastname: string,
		age: number,
		cpf: string,
		public classroom: number,
	) {
		// * O super é utilizado como uma referência à superclasse.
		super(name, lastname, age, cpf);
	}

	getFullName(): string {
		console.log(`Proveniente de aluno: ${this.name} ${this.lastname}`);
		// * Podemos tanto utilizar o super para chamada do construtor, quanto para acessarmos as propriedades e chamarmos os métodos da superclasse.
		return super.getFullName();
	}
}

const person = new Person('Matheus', 'Cerqueira', 23, '123.456.789-10');
const student = new Student('Felipe', 'Andrade', 32, '123.456.789-10', 302);

console.log(person.getFullName());
console.log(student.getFullName());
