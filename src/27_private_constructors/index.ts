class Database {
	private static database: Database;

	// * Um construtor privado faz com que uma classe não possa ser instanciada fora de seu escopo.
	private constructor(
		private host: string,
		private user: string,
		private password: string,
	) {}

	connect(): void {
		console.log(
			`Conectado ao banco de dados em ${this.host} com usuário ${this.user}.`,
		);
	}

	// Abaixo, estaremos utilizando um método para criação de uma nova instância, caso essa ainda não exista.
	static getDatabase(host: string, user: string, password: string): Database {
		if (Database.database) return Database.database;
		Database.database = new Database(host, user, password);
		return Database.database;
	}
}

const db = Database.getDatabase('localhost', 'root', '12345678');
db.connect();
const newDb = Database.getDatabase('localhost', 'root', '12345678');
newDb.connect();
// Como podemos ver, se tratam da mesma instância:
console.log(db === newDb);
