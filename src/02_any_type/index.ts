// ! O tipo any é utilizado apenas em último caso, sendo evitado na maioria dos casos. Caso realmente seja necessário, devemos deixar a tipagem explícita como any.

// eslint-disable-next-line
function showMessage(msg: any) {
	return msg;
}

console.log(showMessage([1, 2, 3]));
console.log(showMessage('Olá'));
console.log(showMessage(10));
