// * Os generic types são utilizados quando não temos certeza da tipagem a ser recebida. Com eles, o TypeScript realiza a inferência de tipos através dos parâmetros passados a nossa função.

// * Também conseguimos passar nossos generic types como uma forma de parâmetro para nossos alias:
type FilterCallback<U> = (value: U, index?: number, array?: U[]) => boolean;

// * Também podemos fazer com que nossos generic types seja inferidos a cada chamada pelo TypeScript, basta adicionar nosso generic no início da atribuição, sendo assim, pertencente a função.
export type FilterCallbackInference = <U>(
	value: U,
	index?: number,
	array?: U[],
) => boolean;

// * Utilizando o tipo genérico diretamente na função, podemos passar, ou receber via inferência, o tipo em <T>. É possível utilizar a tipagem em qualquer local de nossa função:
function myFilter<T>(array: T[], callbackfn: FilterCallback<T>): T[] {
	const newArray: T[] = [];

	array.forEach((element) => {
		if (callbackfn(element)) newArray.push(element);
	});

	return newArray;
}

const numericArray = [1, 2, 3, 4, 5];
// * O TypeScript irá identificar que numericArray é um array numérico e replicar o tipo no restante da função:
const filteredArray = myFilter(numericArray, (value) => value < 5);
console.log(filteredArray);
