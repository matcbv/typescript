// * Podemos utilizar chaves como tipos, tornando a tipagem dinâmica:
type Car = {
	brand: string;
	year: number;
	name: string;
};

// * Dessa forma, Truck irá possuir os mesmos tipos que Car dinamicamente:
type Truck = {
	brand: Car['brand'];
	year: Car['year'];
	name: Car['name'];
};

const truck: Truck = {
	brand: 'Volvo',
	year: 2025,
	name: 'VNL 860',
};
console.log(truck);
