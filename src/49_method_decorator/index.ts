// * A estrutura de um method decorator é diferente de trabalhar com classes. Ele recebe três valores padrões via parâmetro. Também podemos trabalhar com decorator factory em method decorators, caso necessário.
function methodDecorator(
	// * Os decorators são executados somente uma vez, durante a definição da classe, e não na criação de cada instância. Dessa forma, as propriedades de seu escopo e as alterações no property descriptor serão compartilhadas entre todas as instâncias.

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	target: any, // A função contrutora (classe), para métodos estáticos ou constructor, ou o prototype da classe, para métodos de instância.
	propertyKey: string, // O nome do método.
	descriptor: PropertyDescriptor, // O property descriptor do método.
): PropertyDescriptor | void {
	console.log(Object.getOwnPropertyNames(target));
	console.log(propertyKey);
	console.log(descriptor);
	// * descriptor.value é o valor do próprio método.
	descriptor.value = (...args: string[]) => {
		return args[0]?.toUpperCase();
	};

	// * Caso retornemos algo em nosso method decorator, o valor será utilizado como novo property descriptor. Caso contrário, o valor antigo com as modificações feitas será utilizado. Vale lembrar que o property descriptor é um objeto, e retornar algo diferente disso é incorreto.
	// ! return = 1; # Erro!
}

export class Person {
	name: string;
	lastname: string;
	age: number;

	constructor(nome: string, sobrenome: string, idade: number) {
		this.name = nome;
		this.lastname = sobrenome;
		this.age = idade;
	}

	@methodDecorator
	myMethod(msg: string): string {
		return `${this.name} ${this.lastname}: ${msg}`;
	}

	get fullname(): string {
		return this.name + ' ' + this.lastname;
	}

	set fullname(value: string) {
		const names = value.split(/\s+/g);
		const firstName = names.shift();
		if (!firstName) return;
		this.name = firstName;
		this.lastname = names.join(' ');
	}
}

const person = new Person('Matheus', 'Cerqueira', 23);
const res = person.myMethod('Olá, mundo!');

console.log(res);
