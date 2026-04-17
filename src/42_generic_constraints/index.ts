// * No TypeScript, temos as restrições para generic types. Com a palavra-chave extends, podemos aplicar uma restrição em nosso tipo genérico. No exemplo abaixo, K deve ser uma chave de O para ser aceito.
type GetKeyFn = <O, K extends keyof O>(object: O, key: K) => O[K];

const getKey: GetKeyFn = (object, key) => object[key];

const person = {
	name: 'Matheus',
	lastname: 'Cerqueira',
	age: 23,
};

const name = getKey(person, 'name');
console.log(name);
