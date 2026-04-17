/* eslint-disable @typescript-eslint/no-explicit-any */

type Constructor = new (...args: any[]) => any;

/*
    Ao trabalharmos com decorators, temos dois processos que são executados, seguindo ordens diferentes.

    * Avaliação: Feita de cima pra baixo. Se baseia em gerar os decoradores das decorator factories e resolver a referência dos decorators.

    * Execução: Feita de baixo pra cima. Executa os decoradores resolvidos na avaliação.

	* Obs.: Também poderíamos utilizar uma decorator factory em nosso segundo decorator, se necessário, e assim por diante.
*/
@composition
@decorator(1, 2, 3)
class Person {
	values!: number[];

	constructor(
		public name: string,
		public lastname: string,
	) {}
}

// * Resolvido na avaliação:
function decorator(...values: number[]) {
	// * Resolvido na execução:
	return function <T extends Constructor>(target: T) {
		console.log('Passando pelo primeiro decorador');
		console.log('decorator target:', target);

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

// * Como temos apenas o decorador, a avaliação resolve apenas sua referência (obtém a função associada ao nome composition).
function composition(target: Constructor) {
	console.log('Passando pelo segundo decorador');
	// * Nosso decorador realizando a composição irá receber o retorno do primeiro decorador, nesse caso, a função anônima criada por ele.
	console.log('composition target:', target);

	return target;
}

const animal = new Person('Matheus', 'Cerqueira');

console.log(animal.values);
