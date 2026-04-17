// * Na agregação, ambas as classes dependem uma da outra, entretanto, ainda podem existir individualmente. A classe ShoppingCart precisa de Product para exercer sua função, assim como Product precisa de ShoppingCart, por mais que sozinhas ainda possam funcionar.
class ShoppingCart {
	private products: Product[] = [];

	addProducts(...products: Product[]) {
		this.products = [...this.products, ...products];
	}

	getTotalPrice() {
		return this.products
			.reduce((totalPrice, product) => totalPrice + product.price, 0)
			.toFixed(2);
	}

	get quantidade() {
		return this.products.length;
	}
}

class Product {
	constructor(
		public name: string,
		public price: number,
	) {}
}

const shorts = new Product('Bermuda', 150);
const pen = new Product('Caneta', 2.5);
const cart = new ShoppingCart();
cart.addProducts(shorts, pen);
console.log(cart.quantidade);
console.log(cart.getTotalPrice());
