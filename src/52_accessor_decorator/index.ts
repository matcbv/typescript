function uppercase(
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	target: any, // A função contrutora (classe), para métodos estáticos ou constructor, ou o prototype da classe, para métodos de instância.
	propertyKey: string, // O nome do método
	descriptor: PropertyDescriptor, // O property descriptor do método.
) {
	console.log(target);
	console.log(propertyKey);
	console.log(descriptor);

	// No exemplo abaixo, iremos alterar o accessor set:
	const originalSet = descriptor.set; // Armazenado o set original para usá-lo na nova função. Caso usássemos o set antigo diretamente, geraria um loop).

	descriptor.set = function (value: string) {
		/*
            * Chamando nosso set e passando o valor de this, que será a instância da classe recebida. A ordem abaixo é satisfeita:

            1° - person.name = "Matheus"
            2° - Propriedade name não é encontrada na instância (person)
            3° - Encontra o accessor name no Person.prototype
            4° - Chama setter.call(person, "Matheus")
            5° - this === person
		*/
		originalSet?.call(this, value.toUpperCase());
	};
}

class Person {
	private _name!: string;

	// * Ao trabalharmos com accessor decorators, devemos aplicá-lo somente ao primeiro accessor especificado no documento. Isso se dá pois o getter e setter não são tratados individualmente, ambos são contidos no mesmo property descriptor.
	@uppercase
	set name(value: string) {
		this._name = value;
	}

	get name() {
		return this._name;
	}
}

const person = new Person();
person.name = 'Matheus';

console.log(person.name);
