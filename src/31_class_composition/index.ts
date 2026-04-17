// * Na composição, nenhuma das classes pode existir de forma independente. Se a classe proprietária (Car) for destruída, a componente (Engine) também será. Elas possuem uma dependência vital uma com a outra.
class Car {
	private readonly motor = new Engine();

	turnOn(): void {
		this.motor.turnOn();
	}

	accelerate(): void {
		this.motor.accelerate();
	}

	break(): void {
		this.motor.break();
	}

	turnOff(): void {
		this.motor.turnOff();
	}
}

class Engine {
	turnOn(): void {
		console.log('Motor foi ligado.');
	}

	accelerate(): void {
		console.log('Motor está acelerando...');
	}

	break(): void {
		console.log('Motor está parando...');
	}

	turnOff(): void {
		console.log('Motor está desligado.');
	}
}

const car = new Car();

car.turnOn();
car.accelerate();
car.break();
car.turnOff();
