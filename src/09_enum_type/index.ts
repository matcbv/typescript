// * Em TypeScript, conseguimos criar enums. Podemos criá-los através da palavra-chave enum:
enum Colors {
	RED = 10,
	GREEN = 100,
	BLUE,
}
// * Ao criarmos enums de mesmo nome, ocorre o chamado enum merging, onde ocorre uma fusão entre os dois enums.
enum Colors {
	YELLOW = 'YELLOW',
	WHITE = 200,
	BLACK,
}

function selectColor(cor: Colors): void {
	console.log(Colors[cor]);
}

// * Podemos passar números ou  diretamente, porém não strings literais.
selectColor(101);
// ! selectColor('RED') # Erro!
console.log(Colors['YELLOW']);
selectColor(201);
