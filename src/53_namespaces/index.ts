/* eslint-disable @typescript-eslint/no-namespace */

// Através dos Namespaces conseguimos criar escopos separados do resto do nosso código.
namespace MyNamespace {
	// * Através da palavra-chave export, podemos exportar nossos elementos de dentro do namespace.
	export const name = 'Matheus';

	export class NamespacePerson {
		constructor(public name: string) {}
	}
}

// Podemos acessar os elementos exportados do nosso namespace para utilizá-los:
const person = new MyNamespace.NamespacePerson('Lucas');
console.log(person);
