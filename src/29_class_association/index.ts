// * A associação é um tipo de associação entre classes, sendo a mais fraca entre elas.
class Writer {
	private _instrument: Instrument | null = null;

	constructor(private _name: string) {}

	get nome() {
		return this._name;
	}

	set instrument(instrument: Instrument) {
		this._instrument = instrument;
	}

	// * Estamos realizando a associação através do método write(), que será dependente de _instrument, entretanto, continuará funcionando na ausência dele.
	write(): void {
		if (this._instrument) {
			this._instrument.write();
		} else {
			console.log('Nenhum instrumento foi entregue ao escritor.');
		}
	}
}

// * Writer (alto nível) não depende de Pen ou Paintbrush (baixo nível) diretamente. Ambos dependem da abstração Instrument. Isso se enquadra no conceito da Dependency Inversion (SOLID), onde módulos de alto nível não devem depender de módulos de baixo nível, e sim de abstrações.
abstract class Instrument {
	constructor(private _name: string) {}

	// * As subclasses de Instrument também terão o método write(), podendo funcionar se forma independente a writer():
	abstract write(): void;

	get name() {
		return this._name;
	}
}

class Pen extends Instrument {
	write(): void {
		console.log(`${this.name} está escrevendo...`);
	}
}

class Paintbrush extends Instrument {
	write(): void {
		console.log(`${this.name} está pintando...`);
	}
}

const writer = new Writer('Matheus');
writer.write();

const pen = new Pen('Bic');
writer.instrument = pen;
writer.write();

const paintbrush = new Paintbrush('Faber-Castell');
writer.instrument = paintbrush;
writer.write();
