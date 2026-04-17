import validator from './module.js';

const myFunction = () => {
	console.log('Sou uma função');
};
console.log(validator.isFunction(myFunction));
