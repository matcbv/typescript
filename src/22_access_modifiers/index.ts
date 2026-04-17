// * Os modificadores de acesso nos permitem filtrar onde o acesso a determinada propriedade/método será permitido.
export class Company {
	// * Com public, nossas propriedades/métodos conseguirão ser acessados nos escopos da sua classe, subclasses e global.
	public readonly name: string;
	/*
		* Com private, o acesso será limitado somente ao escopo de sua classe.

		Obs.: Colocando a palavra-chave readonly na propriedade, impedimos sua reatribuição. Já com readonly no formato: readonly Colaborator[], estaríamos impedindo qualquer manipulação de dados do array passado. O segundo caso é útil caso fossemos receber um já inicializar nossa propriedade com os dados finais.
	*/
	private readonly colaborators: Colaborator[] = [];
	// * Por último, o protected permite o acesso aos escopos da sua classe e suas subclasses.
	protected readonly cnpj: string;

	constructor(name: string, cnpj: string) {
		this.name = name;
		this.cnpj = cnpj;
	}

	// * Quando nenhum modificador é passado, o public é aplicado por padrão.
	addColaborators(...colaborators: Colaborator[]): void {
		colaborators.forEach((colaborator) => this.colaborators.push(colaborator));
	}

	showColaborators(): void {
		this.colaborators.forEach((colaborator) => console.log(colaborator));
	}
}

export class Colaborator {
	constructor(
		// ! Ao utilizar parameter properties, o modificador public, assim como os outros, deve ser especificado.
		public readonly name: string,
		public readonly lastname: string,
	) {}
}

const colaborator = new Colaborator('Lucas', 'Silva');
const myCompany = new Company(
	'TryCode Technologies Ltda.',
	'12.345.678/0001-90',
);
myCompany.addColaborators(colaborator);
