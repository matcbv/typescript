/*
	* Ao trabalharmos com objetos, há alguns tipos que podem nos confundir:

	object: qualquer valor não primitivo (objetos, arrays, funções, classes, etc).
	{}: qualquer valor que não seja null ou undefined.

	Caso sejam utilizados na tipagem de um objeto, teríamos um erro ao acessar as propriedades, pois não há garantia que elas existam nele.
*/

// * Após criarmos nosso modelo de objeto, não é mais possível adicionarmos novas chaves a ele, somente alterar valores das chaves existentes.
const myObject = {
	firstKey: 'first value',
	secondKey: 'second value',
};

myObject.firstKey = 'new value';
// ! object.newKey = 'value'; # Erro!

// O ideal, é sempre organizarmos nosso projeto para que a estrutura do objeto criado seja mantida, entretanto, há soluções no caso da necessidade de adicionarmos chaves a ele.
const newObject: {
	firstKey: string;
	readonly secondKey: string; // * Através da palavra-chave readonly, tornamos a chave imutável.
	thirdKey?: string; // * Chave opcional (?).
	[key: string]: string; // * Index Signature: Permite que nosso objeto tenha qualquer quantidade de propriedades que sigam a tipagem determinada pela regra.
} = {
	firstKey: 'first value',
	secondKey: 'second value',
};

newObject.thirdKey = 'Essa chave é opcional';
newObject.newKey = 'Valor aleatório';

// * Record<keyType, valueType>: Utilitário de tipagem que define o tipo das chaves e dos valores de um objeto. Permite criar objetos com múltiplas propriedades seguindo esse padrão de chave e valor. Não é possível especificar a tipagem de chaves específicas do objeto.
const dynamicObject: Record<string, unknown> = {
	firstKey: 'first value',
	secondKey: 'second value',
};

dynamicObject.dynamicKey = 'Valor dinâmico';
