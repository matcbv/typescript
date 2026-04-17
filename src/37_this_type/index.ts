export class Calculator {
	constructor(public numero: number) {}
	// * Retornar o this não é nada mais que retornar a referência ao objeto criado por ela. Isso torna possível realizarmos chamadas em cadeia.
	add(n: number): this {
		this.numero += n;
		return this;
	}

	subtract(n: number): this {
		this.numero -= n;
		return this;
	}

	divide(n: number): this {
		this.numero /= n;
		return this;
	}

	multiply(n: number): this {
		this.numero *= n;
		return this;
	}
}

export class Subcalculator extends Calculator {
	pow(n: number): this {
		this.numero **= n;
		return this;
	}
}

const calculadora = new Subcalculator(10);
// Realizando chamadas em cadeia:
calculadora.add(5).multiply(2).divide(2).subtract(5).pow(2);
console.log(calculadora);

// * Esse caso se enquadra no padrão de projeto Builder da GoF. É muito utilizado ao inicializar objetos com muitas propriedades no construtor, permitindo que algumas delas sejam alteradas posteriormente.
export class RequestBuilder {
	// Valores iniciais a serem alterados posteriormente:
	private method: 'get' | 'post' | null = null;
	private url: string | null = null;

	setMethod(method: 'get' | 'post'): this {
		this.method = method;
		return this;
	}

	setUrl(url: string): this {
		this.url = url;
		return this;
	}

	send(): void {
		console.log(`Enviando dados via ${this.method} para: ${this.url}`);
	}
}

const request = new RequestBuilder(); // Inicializando o builder.
request.setUrl('http://www.google.com').setMethod('post').send(); // Adicionando os valores a serem utilizados.
