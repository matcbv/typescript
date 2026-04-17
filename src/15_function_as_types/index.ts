/*
	*Podemos criar alias de funções personalizadas. Temos dois formatos que podemos utilizar:

	type ObjectFn = {
		* mapStringsArrow: (item: string) => string; ---> Property Function
		* mapStringsMethod(item: string): string; ---> Method Syntax
	};

	* A property function utiliza contravariância, enquanto method syntax utiliza bivariância (Tópico avançado). 
*/
type MapStringsCallback = (item: string) => string;

/*
	* Também existem tipagens genéricas para funções, entretanto, devem ser evitadas:

		Function — tem os métodos .call(), .bind(), .apply(), mas com tipagem fraca (retornam any).
		CallableFunction — também tem esses métodos, porém com tipagem mais precisa e refinada.
*/
function mappingStrings(
	array: string[],
	callbackFn: MapStringsCallback, // * Realizando a tipagem do parâmetro com o alias de função criado.
): string[] {
	const newArray: string[] = [];

	for (const item of array) {
		newArray.push(callbackFn(item));
	}

	return newArray;
}

const abc = ['a', 'b', 'c'];
// Passando um array de strings e uma função de callback para mappingStrings:
const abcMapped = mappingStrings(abc, (item) => {
	return item.toUpperCase();
});

console.log(abcMapped);
