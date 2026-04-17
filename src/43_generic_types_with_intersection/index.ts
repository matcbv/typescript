// * Podemos também utilizar intersection com generic types. Abaixo, esperamos um retorno que seja a interseção dos dois tipos utilizados.
function combineObjects<F, S>(firstObject: F, secondObject: S): F & S {
	return { ...firstObject, ...secondObject };
}

const firstObject = { firstKey: 'First value' };
const secondObject = { secondKey: 'Second value' };

const combinedObject = combineObjects(firstObject, secondObject);

console.log(combinedObject);
