/*
    * Variância define como a relação de subtipagem entre tipos se comporta quando esses tipos são usados dentro de outros tipos.

    Existem quatro tipos de variância, vamos entender cada uma delas abaixo:
*/

// ---------- Covariância ----------

// * Na covariância, a relação de subtipagem é mantida.

class Animal {
	constructor(public name: string) {}
}

class Dog extends Animal {
	bark(): void {
		console.log(`${this.name} is barking: woof, woof`);
	}
}

type CreateAnimal<T> = (name: string) => T;

// * Como CreateAnimal<T> retorna T, ele é covariante. Portanto, mesmo esperando Animal, é seguro retornar um subtipo (Dog).
const handlerAnimal: CreateAnimal<Animal> = (name) => new Dog(name);

/*
    * Podemos notar que, mesmo retornando Dog, o método bark() não está disponível. Isso ocorre pois especificamos nosso tipo genérico como Animal.
    
    * O TypeScript não faz Type narrowing em retornos por questões de segurança, como no caso de um dia alterarmos o retorno para new Animal(). Isso quebraria nosso código onde estivéssemos usando o método bark().
*/

const animal = handlerAnimal('Matheus');
console.log(animal.name);

// ---------- Contravariância ----------

class Person {
	talk() {
		console.log('Talking...');
	}
}

class Writer extends Person {
	write() {
		console.log('Writing...');
	}
}

type Handler<T> = (writer: T) => void;

/*
    * Nossa função processWriter espera receber uma função com um parâmetro do tipo Writer e é aqui que entra a contravariância. A contravariância segue o conceito de que uma função pode consumir (via parâmetro) algo mais genérico que o esperado.

    * No caso da contravariância, também podemos afirmar que Handler<Person> é subtipo de Handler<Writer> (Não estamos falando em herança, e sim em relações de tipos).

	* Obs.: A contravariância é sobre compatibilidade entre tipos, visando segurança de substituição. Não importa o escopo ou o corpo da função, mas sim a tipagem envolvida na atribuição.
*/
function processWriter(handler: Handler<Writer>) {
	const writer = new Writer();
	handler(writer);
}

const handlePerson = (person: Person) => person.talk();

processWriter(handlePerson);

// ---------- Invariância ----------

// * A invariância ocorre quando nosso tipo trabalha com ambos parâmetro e retorno em sua estrutura. Isso o faz aceitar somente o tipo que o foi inferido, nem mais genérico ou mais específico.
type IncrementFn<T> = (object: T) => T;

class Vehicle {
	race() {
		console.log('Vrummm...');
	}
}

class Car extends Vehicle {
	honk() {
		console.log('Honk Honk!');
	}
}

// Inferindo o tipo como Car:
export const callMethods: IncrementFn<Car> = (car) => {
	// Nota-se que só utilizamos o método race, sendo seguro passar o tipo Vehicle.
	car.race();
	return car;
};

export const vehicle = new Vehicle();

/*
	Entretando o método não irá aceitar, devido a invariância contida no método:
	
	! callMethods(vehicle); # Erro por invariância!
*/
// ---------- Bivariância ----------

// * A bivariância, ao contrário da invariância, aceita os dois lados, seja mais genérico ou mais específico. Ela ocorre principalmente em métodos de objetos (não arrow functions):

interface MethodTemplate<T> {
	genericMethod(value: T): void;
}

class Movie {
	constructor(public movieName: string) {}
}

class Trailer extends Movie {
	preview() {
		console.log('Coming soon to theaters...');
	}
}

// * Abaixo, temos um objeto que espera o tipo Movie, entretanto, acabamos passando um tipo mais específico (Trailer). Por mais que isso seja inseguro, o TypeScript acaba aceitando devido a bivariância.
const object: MethodTemplate<Movie> = {
	genericMethod(value: Trailer) {
		value.preview();
	},
};

export const movie = new Movie('Interesletar');
const trailer = new Trailer('Interestelar');

object.genericMethod(trailer);
/*
	Ao passarmos movie, será lançado um erro, pois o método preview é pertencente somente a Trailer.
	
	! object.genericMethod(movie); # Erro!
*/
