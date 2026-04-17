// * Através da palavra-chave typeof, conseguimos obter o retorno da inferência de tipos feita pelo TypeScriot. Agora, o tipo colorsType terá a mesma estrutura que o objeto colors.
type colorsType = typeof colors;

const colors = {
	red: 'vermelho',
	green: 'verde',
	blue: 'blue',
};

// * E através de keyof, conseguimos obter dinamicamente as chaves de um tipo em formato union type.
function translateColor(color: keyof colorsType, obj: colorsType) {
	return obj[color];
}

console.log(translateColor('red', colors));
