const object: Record<string, string | number> = {
	name: 'Matheus',
	lastname: 'Cerqueira',
	age: 30,
};
console.log(object);

type Person = {
	name: string;
	lastname?: string;
	age: number;
};

// * Com o tipo utilitário Required, transformamos todos as propriedades do nosso tipo em obrigatórias.
type PersonRequired = Required<Person>;
// * Com Partial, temos o efeito contrário, todas as propriedade passam a ser opcionais.
type PersonPartial = Partial<PersonRequired>;
// * Já Readonly, que transforma todas as propriedades em readonly.
type PersonReadonly = Readonly<PersonPartial>;
// * O Pick já funciona de forma diferente, ele é responsável por selecionar somente as chaves passadas que sejam pertencentes ao objeto em questão.
type PersonPick = Pick<PersonReadonly, 'name' | 'lastname'>;

const anotherObject: PersonPick = {
	name: 'Matheus',
	lastname: 'Cerqueira',
};
console.log(anotherObject);

type ABC = 'A' | 'B' | 'C';
type CDE = 'C' | 'D' | 'E';
// * Com o utilitário Exclude<T, U>, nos será retornado apenas as propriedades de T que não estejam em U.
export type TipoExclude = Exclude<ABC, CDE>;
// * Por fim, o Extract tem a função oposta, retornando apenas as propriedades de T que pertencam também a U.
export type TipoExtract = Extract<ABC, CDE>;
// ! Obs.: Exclude e Extract operam sobre union types. Portanto, ao trabalharmos com objetos, por exemplo, devemos utilizar keyof para obtermos os valores em formato union.

type Database = {
	_id: string;
	name: string;
	age: number;
};

// Abaixo, temos um exemplo utilizando os utility types vistos, onde iremos substituir o campo _id por id para padronização.
export type DatabaseApi = Pick<Database, Exclude<keyof Database, '_id'>> & {
	id: string;
};
// * O que foi feito acima, pode ser simplificado para o uso do utility type Omit, que aceita objetos diretamente:
type NewDatabaseApi = Omit<Database, '_id'> & { id: string };

const DatabaseData: NewDatabaseApi = {
	id: 'qwertasdf',
	name: 'Matheus',
	age: 23,
};
console.log(DatabaseData);
