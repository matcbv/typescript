/* eslint-disable @typescript-eslint/no-explicit-any */

// * Passando a função criada como decorator da classe. Dessa forma, irá receber a classe automaticamenter.
@decorator
class Person {
	constructor(
		public name: string,
		public lastname: string,
	) {}
}

/*
	Quando utilizamos:

	* <T extends MyClass>

	T espera receber um objeto com a mesma estrutura da instância de MyClass.

	 No caso, se passarmos uma nova classe para ser herdada, devemos utilizar o lado construtor e não da instância:

	* <T extends new (...args: any[]) => any>

	* Assim, T espera receber um construtor (classe ou qualquer função construtora) que receber qualquer número de argumentos de qualquer tipo, retornando qualquer coisa. Também poderiamos utilizar MyClass no retorno, informando que o retorno seria um objeto com a estrutura da instância de MyClass. Vale ressaltar que isso limitaria o uso do decorador para classes compatíveis com MyClass.
*/
function decorator<T extends new (...args: any[]) => any>(target: T) {
	// Abaixo, retornaremos uma classe anônima que herda da classe recebida pelo nosso decorator:
	return class extends target {
		// * Como especificamos any no retorno, o TypeScript não sabe qual será o tipo da instância retornada pelo construtor. Portanto, não conhece as propriedades da classe herdada. Dito isso, caso formos alterar ou adicionar propriedades à nossa classe decorada, é mais seguro redeclararmos essas propriedades.
		name: string;
		lastname: string;

		// Recebendo os argumentos passados ao decorator:
		constructor(...args: any[]) {
			// Passando-os para a classe decorada:
			super(...args);
			// * Com o decorator, nos é permitido alterarmos ou adicionarmos propriedades da classe decorada.
			this.name = this.invert(args[0]);
			this.lastname = this.invert(args[1]);
		}

		// * Adicionando um novo método à classe decorada.
		invert(value: string): string {
			return value.split('').reverse().join('');
		}
	};
}

const animal = new Person('Matheus', 'Cerqueira');
console.log(animal);
