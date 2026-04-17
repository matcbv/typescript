/* eslint-disable @typescript-eslint/no-explicit-any */

// * Passamos os parâmetros de nossa decorator factory como feito abaixo:
@decorator(1, 2, 3)
class Person {
	values!: number[];

	constructor(
		public name: string,
		public lastname: string,
	) {}
}

// * Uma decorator factory (fábrica de decorador) consiste em uma função que engloba e retorna nossos decoratores. Sua principal função é receber parâmetros para uso interno do decorador através de closure.
function decorator(...values: number[]) {
	// * O verdadeiro decorador será a função anônima retornada abaixo, que irá retornar a classe anônima para ser utilizada.
	return function <T extends new (...args: any[]) => any>(target: T) {
		return class extends target {
			name: string;
			lastname: string;

			constructor(...args: any[]) {
				super(...args);
				this.name = this.invert(args[0]);
				this.lastname = this.invert(args[1]);
				this.values = values;
			}

			invert(value: string): string {
				return value.split('').reverse().join('');
			}
		};
	};
}

const animal = new Person('Matheus', 'Cerqueira');

console.log(animal.values);
