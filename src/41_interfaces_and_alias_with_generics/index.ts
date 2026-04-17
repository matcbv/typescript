// * Os generics em interfaces e type alias funcionam da mesma maneira vista anteriormente.
interface ProtocolPerson<T, U> {
	name: T;
	lastname: T;
	age: U;
}

// * Podemos também definir valores padrões para nossos generics:
type TypePerson<T = string, U = number> = {
	name: T;
	lastname: T;
	age: U;
};

const firstPerson: ProtocolPerson<string, number> = {
	name: 'Matheus',
	lastname: 'Cerqueira',
	age: 23,
};

// Abaixo, o TypeScript irá utilizar a tipagem padrão definida em TypePerson:
const secondPerson: TypePerson = {
	name: 'Lucas',
	lastname: 'Alves',
	age: 23,
};

console.log(firstPerson);
console.log(secondPerson);
