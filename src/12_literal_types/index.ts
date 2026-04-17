// * Em TypesCript, temos os literal types, eles são subtipos de um tipo específico. Em JavaScript, temos uma amostra disso ao utilizarmos const:
export const color = 'red'; // O valor 'red' é um subtipo de string. Logo, const aceita somente esse subtipo.

const person = {
	name: 'Matheus' as const, // * Com as palavras-chave as const, conseguimos tornar a chave name imutável.
	age: 23,
};

// Podemos até tornar let imutável, porém, faz bem mais sentido usarmos const.
export let anotherColor = 'green' as const; // eslint-disable-line

// ! person.name = 'Marcos' # Erro!
person.age = 24;

function chooseColor(color: 'Red' | 'Green' | 'Blue'): string {
	return `You chose the color ${color}`;
}

console.log(chooseColor('Red'));
