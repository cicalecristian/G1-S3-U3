// 1) Quali sono i tipi primitivi principali in TypeScript?
// i tipi primitivi principali in TS sono:
// string, number, boolean, undefined, null, any.
// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.
var nome = "Cristian";
var age = 20;
var typeScript = true;
// 3) Tipizza il parametro della seguente funzione:
// const greet = (name) => { return "Ciao " + name }
var greet = function (name) {
    return "Ciao " + name;
};
// 4) Specifica il tipo di ritorno della seguente funzione:
// const sum = (a: number, b: number) => { return a + b }
var sum = function (a, b) {
    return a + b;
};
// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.
var prezzo = function (price, iva) {
    if (iva === void 0) { iva = 22; }
    return price + (price * iva) / 100;
};
// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.
var concatena = function (s1, s2) {
    var concatenaded = s1 + s2;
    return concatenaded.length;
};
// 7) Cos'è un Type Union e come si scrive?
// Type Union è un unione di tipi e significa prevedere per una variabile un tipo appartenente a più insiemi, es:
var mixed = "salve";
mixed = 7;
// 8) Crea una variabile che possa contenere un numero, null o undefined.
var nNu;
// 10) Tipizza il seguente array di numeri nei due modi possibili:
// const numbers = [1, 2, 3]
var numbers = [1, 2, 3];
var numbers2 = [1, 2, 3];
// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.
var tupleArray = [
    "primo",
    "secondo",
    "terzo",
    1,
    2,
];
// 15) Crea un array tipizzato di oggetti "Studente" con nome e voto.
var studenti = [
    { nome: "Luca", voto: 6 },
    { nome: "Maria", voto: 8 },
    { nome: "Giulia", voto: 10 },
];
// 17) Crea un oggetto che implementi l'interfaccia Auto.
var myCar = {};
