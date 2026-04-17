// * Os alias types são tipos personalizados, criados de forma a melhorar a compreensão e legibilidade do código. Por padrão, devem ser criados com a inicial maiúscula.
type Idade = number;
type RGB = 'Red' | 'Green' | 'Blue';
type CMYK = 'Ciano' | 'Magenta' | 'Yellow' | 'Black';
// * Podemos utilizar union types para unirmos os dois alias criados.
type FavoriteColor = RGB | CMYK;

// * Podemos especificar tipos, inclusive alias, dentro de outros alias.
type Person = {
	name: string;
	age: Idade;
	salary: number;
	favoriteColor?: FavoriteColor;
};

const person: Person = {
	name: 'Matheus',
	age: 23,
	salary: 10_000,
};

function setFavoriteColor(person: Person, color: FavoriteColor) {
	return { ...person, favoriteColor: color };
}

console.log(setFavoriteColor(person, 'Red'));
