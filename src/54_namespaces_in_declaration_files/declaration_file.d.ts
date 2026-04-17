// Devemos sempre adicionar nossas declarações personalizada em um namespace de mesmo nome do original da biblioteca.
declare namespace validator {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	function isFunction(fn: (...args: any[]) => any): boolean;
}
