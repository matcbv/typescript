// Os intersection types podem ser utilizados de duas principais formas:
type HasName = { name: string };
type HasLastname = { lastname: string };
type HasAge = { age: number };
// * 1° forma: Como operador adicional (and):
type Person = HasName & HasLastname & HasAge;
// O objeto person será obrigado a conter todos os tipos do alias Person criado.
const person: Person = {
	name: 'Matheus',
	lastname: 'Cerqueira',
	age: 23,
};

console.log(person);

// * 2° forma: Usado como interseção, onde somente o valor que se repetir em todos os alias será levado em conta:
type AB = 'A' | 'B';
type AC = 'A' | 'C';
export type Intersection = AC & AB; // Intersection = 'A'
