/*
    * O tipo undefined é muito utilizado de forma implícita. Abaixo, o parâmetro opcional lastname segue a estrutura abaixo:

        lastname: string | undefined;
*/
function createPerson(name: string, lastname?: string): string {
	// Por ser opcional, devemos realizar a validação do parâmetro;
	const fullName = lastname ? name.concat(' ', lastname) : name;
	return fullName;
}

console.log(createPerson('Matheus', 'Cerqueira'));

// * Já null é mais utilizado de forma explícita:

export let name: string | null; // Declaração de variáveis.

// eslint-disable-next-line
function squareOf(number: any) {
	const result = typeof number === 'number' ? number ^ 2 : null;
	return result;
}

const result = squareOf(2);
// Validações em condicionais e avaliações de curto-circuito:
if (result === null) {
	console.log('Número inválido!');
} else {
	console.log(result);
}
