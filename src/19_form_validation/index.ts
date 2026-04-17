import validator from 'validator';

const SHOW_ERROR_MESSAGES = 'show-error-message';

const form = document.querySelector('.form') as HTMLFormElement;
const username = document.querySelector('.username') as HTMLInputElement;
const email = document.querySelector('.email') as HTMLInputElement;
const password = document.querySelector('.password') as HTMLInputElement;
const confirmationPassword = document.querySelector(
	'.confirmation-password',
) as HTMLInputElement;

form.addEventListener('submit', function (event: Event) {
	event.preventDefault();
	hideErrorMessages(this);
	// * Em event listeners sem arrow function, o this corresponde ao currentTarget. Já com arrow function, seria o this do escopo global.
	console.log(this === event.currentTarget);
	checkForEmptyFields(username, email, password, confirmationPassword);
	checkEmail(email);
	checkEqualPasswords(password, confirmationPassword);
	if (shouldSendForm(this)) console.log('FORMULÁRIO ENVIADO');
});

function checkForEmptyFields(...inputs: HTMLInputElement[]): void {
	inputs.forEach((input) => {
		if (!input.value) showErrorMessage(input, 'Campo não pode ficar vazio');
	});
}

function checkEmail(input: HTMLInputElement): void {
	if (!validator.isEmail(input.value))
		showErrorMessage(input, 'Email inválido');
}

function checkEqualPasswords(
	password: HTMLInputElement,
	confirmationPassword: HTMLInputElement,
) {
	if (password.value !== confirmationPassword.value) {
		showErrorMessage(password, 'Senhas não conferem');
	}
}

function hideErrorMessages(form: HTMLFormElement): void {
	form
		.querySelectorAll('.' + SHOW_ERROR_MESSAGES)
		.forEach((item) => item.classList.remove(SHOW_ERROR_MESSAGES));
}

function showErrorMessage(input: HTMLInputElement, msg: string): void {
	const formFields = input.parentElement as HTMLDivElement;
	const errorMessage = formFields.querySelector(
		'.error-message',
	) as HTMLSpanElement;
	errorMessage.innerText = msg;
	formFields.classList.add(SHOW_ERROR_MESSAGES);
}

function shouldSendForm(form: HTMLFormElement): boolean {
	let send = true;
	form
		.querySelectorAll('.' + SHOW_ERROR_MESSAGES)
		.forEach(() => (send = false));
	return send;
}
