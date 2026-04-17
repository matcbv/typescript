type Person = { type: 'person'; name: string };
type Animal = { type: 'animal'; color: string };
type PersonOrAnimal = Person | Animal;

class Student implements Person {
	/*
        * Implementando o valor seguindo o tipo literal criado para nossa propriedade:

        * Dentro de classes/objetos, tipos primitivos são tratados como mutáveis, portanto, devemos especificar seu tipo, ou utilizar as const.
	*/
	// type : 'person' = 'person' - Menos semântico
	type = 'person' as const;
	constructor(public name: string) {}
}

function showName(obj: PersonOrAnimal) {
	/*
            * Type guards são verificações em tempo de execução que permitem ao TypeScript realizar narrowing ( inferir o tipo mais específico automaticamente ).
            
            Podemos utilizar type guards de três diferentes maneiras:
		*/
	if ('name' in obj) console.log(obj.name); // * Verificação de propriedade com in
	if (obj instanceof Student) console.log(obj.name); // * Verificação da instância com instanceof
	// * Utilizando um tipo literal criado:
	switch (obj.type) {
		case 'person':
			console.log('Nome do aluno:', obj.name);
			return;
		case 'animal':
			console.log('Eu sou um animal.');
			return;
	}
}

const student = new Student('Matheus');
showName(student);
showName({ type: 'animal', color: 'brown' });
