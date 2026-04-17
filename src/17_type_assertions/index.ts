// * Type assertion é uma forma de informarmos ao TypeScript que determinado valor é de um tipo específico.

// No exemplo abaixo, iremos tratar uma elemento HTML de diferentes maneiras:
// * Condicional - útil nos casos em que não há garantia que o elemento existe no DOM.
const body01 = document.querySelector('body');
if (body01) body01.style.backgroundColor = 'red';

// * Non-null assertion operator - Operador exclusivo do TypeScript que informa que o valor não é null nem undefined.
// ! Não recomendado.
const body02 = document.querySelector('body')!;
body02.style.backgroundColor = 'blue';

// * Type assertion
const body03 = document.querySelector('body') as HTMLBodyElement;
body03.style.backgroundColor = 'green';

const body04 = document.querySelector('input') as HTMLInputElement;
body04.focus();

// Double assertion - Conseguimos forças a tipagem de um certo valor. Quase nunca utilizado.
// ! Não recomendado.
const body05 = document.querySelector('input') as unknown as string;
body05.toUpperCase();
