// Ao trabalharmos com classes em TypesCript, temos duas maneiras de realizarmos as tipagens de suas propriedades:
export class Company {
	// * 1° Forma ( Field declaration ) - Campos declarados no corpo da classe, com suas respectivas tipagens.
	public readonly name: string;
	private readonly colaborators: Colaborator[] = [];
	protected readonly cnpj: string;

	constructor(name: string, cnpj: string) {
		this.name = name;
		this.cnpj = cnpj;
	}

	addColaborators(...colaborators: Colaborator[]): void {
		colaborators.forEach((colaborator) => this.colaborators.push(colaborator));
	}

	showColaborators(): void {
		this.colaborators.forEach((colaborator) => console.log(colaborator));
	}
}

export class Colaborator {
	// * 2° Forma ( Parameter properties ) - Declaração e atribuição já aplicadas diretamente no parâmetro do constructor.
	constructor(
		public readonly name: string,
		public readonly lastname: string,
	) {}
}

const colaborator = new Colaborator('Lucas', 'Silva');
const secondColaborator = new Colaborator('Daniel', 'Pereira');

const myCompany = new Company(
	'TryCode Technologies Ltda.',
	'12.345.678/0001-90',
);

myCompany.addColaborators(colaborator, secondColaborator);
// * Abaixo, temos um exemplo de structural types, onde o foco é na estrutura dos tipos, e não nos seus nomes ou origens.
myCompany.addColaborators({
	name: 'Rafael',
	lastname: 'Viana',
});
console.log(myCompany);
myCompany.showColaborators();
