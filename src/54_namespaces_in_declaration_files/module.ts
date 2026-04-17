import validator from 'validator';

// Adicionando a função personalizado na biblioteca validator:
// eslint-disable-next-line @typescript-eslint/no-explicit-any
validator.isFunction = function (fn: (...args: any[]) => any): boolean {
	return typeof fn === 'function';
};

// Exportando nosso módulo personalizado:
export default validator;
