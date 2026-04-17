/* eslint-disable @typescript-eslint/no-explicit-any */

function propertyDecorator(
	target: any, // A função contrutora (classe), para métodos estáticos ou constructor, ou o prototype da classe, para métodos de instância.
	propertyKey: string | symbol, // O nome do método,
): any {
	console.log(Object.getOwnPropertyNames(target));
	console.log(propertyKey);
}

export class Person {
	@propertyDecorator
	name: string;
	@propertyDecorator
	lastname: string;
	age: number;

	constructor(nome: string, sobrenome: string, idade: number) {
		this.name = nome;
		this.lastname = sobrenome;
		this.age = idade;
	}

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
