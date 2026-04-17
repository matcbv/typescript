function parameterDecorator(
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	target: any, // A função contrutora (classe), para métodos estáticos ou constructor, ou o prototype da classe, para métodos de instância.
	propertyKey: string | symbol | undefined, // O nome do método.
	parameterIndex: number, // O índice do parâmetro na lista de parâmetros da função.
): void {
	console.log(Object.getOwnPropertyNames(target));
	console.log(propertyKey);
	console.log(parameterIndex);

	// * Os parameter decorators não trabalham com retorno. Caso retornemos algo, será apenas ignorado.
	// ! return 'Qualquer coisa';
}

export class Person {
	name: string;
	lastname: string;
	age: number;

	// Constructor
	constructor(
		@parameterDecorator nome: string,
		sobrenome: string,
		idade: number,
	) {
		this.name = nome;
		this.lastname = sobrenome;
		this.age = idade;
	}

	// Método de instância
	myMethod(@parameterDecorator msg: string): string {
		return `${this.name} ${this.lastname}: ${msg}`;
	}

	// Método estático
	static staticMethod(@parameterDecorator msg: string): void {
		console.log(msg);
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
