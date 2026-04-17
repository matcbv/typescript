/* eslint-disable */

/*
	* O TypeScript possui inferência de tipos (type inference), um mecanismo que identifica automaticamente os tipos de variáveis, parâmetros e retornos com base nos valores atribuídos e no contexto do código, reduzindo a necessidade de tipagem explícita. Ela é aplicada em variáveis de valores primitivos, arrays e objetos.

	Abaixo, estaremos realizando a tipagem para aprendizado, mesmo não sendo necessária.
*/

// Tipos primitivos:
let name: string = 'Matheus';
let age: number = 23; // Qualquer tipo numérico, até irracionais.
let adult: boolean = true; // true ou false.
let symbol: symbol = Symbol('symbol-aleatório');
let big: bigint = 10n;

// Arrays:
let numbersArray: Array<number> = [1, 2, 3];
let numbersArray2: number[] = [1, 2, 3];
let stringsArray: Array<string> = ['a', 'b', 'c'];
let stringsArray2: string[] = ['a', 'b', 'c'];

// Objetos:
let person: { name: string; age: number; adult?: boolean } = {
	name: 'Matheus',
	age: 23,
};

// Funções:
function some(x: number, y: number): number {
	return x + y;
}

const some2: (x: number, y: number) => number = (x, y) => x + y;

// * No exemplo abaixo, a inferência identifica o tipo do valor retornado e automaticamentem o define para a variável result.
const result = some(2, 3);
