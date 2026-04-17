// * Structural Type System é o sistema de tipagem usado pelo TypeScript, onde o foco é na estrutura dos tipos, e não nos seus nomes ou origens. Ele não se importa se a comparação é feita entre dois tipos com nomes diferentes, mas sim se a estrutura entre eles é compatível.
type User = { username: string; password: string };
type AnotherUser = { username: string; password: string; permissions?: string };
// * Alias de função:
type VerifyUserFn = (username: User, sentValue: AnotherUser) => boolean;

// ! Ao utilizarmos o alias de função criado, é necessário que nossa função esteja no formato de arrow function.
const verifyUser: VerifyUserFn = (user, sentValue) => {
	return (
		user.username === sentValue.username && user.password === sentValue.password
	);
};

const dbCredentials = { username: 'matcbv', password: '12345678' };
const sentUser = { username: 'matcbv', password: '12345678' };
// Estaremos passando dois objetos com mesmo formato e iremos perceber que tudo funciona perfeitamente.
const loggedIn = verifyUser(dbCredentials, sentUser);
console.log(loggedIn);

// Outro exemplo que simula isso de forma mais explícita:
type Dog = { name: string; age: number };
type Cat = { name: string; age: number };

const dog: Dog = { name: 'Rex', age: 3 };
const cat: Cat = dog; // TypeScript aceita, pois a estrutura é idêntica.
console.log(cat);
