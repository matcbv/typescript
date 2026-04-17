// * Ao criarmos nosso type, é possível adicionarmos overloads a serem utilizados. No caso do nosso exemplo, irá permitir que nossa função tenha outras estruturas válidas.
type Adder = {
	(x: number): number;
	(x: number, y: number): number;
	(...arg: number[]): number;
};

const adder: Adder = (x: number = 0, y: number = 0, ...args: number[]) => {
	const numericArray = [x, y, ...args];
	return numericArray.reduce((sum, number) => sum + number, 0);
};

// Como podemos ver abaixo, ela irá funcionar corretamente recebendo qualquer quantia de parâmetros:
console.log(adder(1));
console.log(adder(2, 3));
console.log(adder(3, 4, 5, 6));
