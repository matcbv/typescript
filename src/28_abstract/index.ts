abstract class Character {
	// * Métodos e propriedades abstratos tem como característica principal sua ausência de valor ao serem implementados. Eles devem ser, obrigatoriamente, inicializados em todas as subclasses criadas.
	protected abstract emoji: string;

	constructor(
		protected name: string,
		protected strength: number,
		protected health: number,
	) {}

	attack(character: Character): void {
		this.catchphrase();
		character.loseHealth(this.strength);
	}

	loseHealth(attackStrength: number) {
		this.health -= attackStrength;
		console.log(
			`${this.emoji} - ${this.name} agora tem ${this.health} de vida.`,
		);
	}

	protected abstract catchphrase(): void;
}

class Warrior extends Character {
	/*
        * Devemos especificar novamente o modificador de acesso nas subclasses. Podemos apenas ampliar o acesso de nossos elementos abstratos, mas nunca restringir seu acesso.
        Ex.:
            * Protected -> Public ✓
			! Protected -> Private ☓
	*/
	protected emoji = '\u{1F93A}';

	protected catchphrase(): void {
		console.log(this.emoji + ' EXCALIBUUUR!!!');
	}
}

class Monster extends Character {
	protected emoji = '\u{1F9DF}';

	protected catchphrase(): void {
		console.log(this.emoji + ' MUAHAHAHA!');
	}
}

const warrior = new Warrior('Arthur', 100, 500);
const monster = new Monster('Skeleton', 50, 200);

warrior.attack(monster);
monster.attack(warrior);
