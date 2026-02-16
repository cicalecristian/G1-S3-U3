// 1) Quali sono i tipi primitivi principali in TypeScript?
// i tipi primitivi principali in TS sono:
// string, number, boolean, undefined, null, any.

// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.
const nome: string = "Cristian"
const age: number = 20
const typeScript: boolean = true

// 3) Tipizza il parametro della seguente funzione:
// const greet = (name) => { return "Ciao " + name }
const greet = (name: string) => {
  return "Ciao " + name
}

// 4) Specifica il tipo di ritorno della seguente funzione:
// const sum = (a: number, b: number) => { return a + b }
const sum = (a: number, b: number): number => {
  return a + b
}

// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.
const prezzo = (price: number, iva: number = 22): number => {
  return price + (price * iva) / 100
}

// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.
const concatena = (s1: string, s2: string): number => {
  const concatenaded = s1 + s2
  return concatenaded.length
}

// 7) Cos'è un Type Union e come si scrive?
// Type Union è un unione di tipi e significa prevedere per una variabile un tipo appartenente a più insiemi, es:
let mixed: string | number = "salve"
mixed = 7

// 8) Crea una variabile che possa contenere un numero, null o undefined.
let nNu: number | null | undefined

// 9) Crea un tipo per rappresentare i giorni della settimana usando union di stringhe letterali.
type WeekDay =
  | "Lunedì"
  | "Martedì"
  | "Mercoledì"
  | "Giovedì"
  | "Venerdì"
  | "Sabato"
  | "Domenica"

// 10) Tipizza il seguente array di numeri nei due modi possibili:
// const numbers = [1, 2, 3]

const numbers: number[] = [1, 2, 3]
const numbers2: Array<number> = [1, 2, 3]

// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.
const tupleArray: [string, string, string, number, number] = [
  "primo",
  "secondo",
  "terzo",
  1,
  2,
]

// 12) Qual è la differenza tra type e interface?
// Type serve a dichiarare alias di tipi, può rappresentare oggetti, tuple e primitive.
// Interface invece serve per definire la forma di un oggetto o di una strttura dati.

// 13) Definisci un'interfaccia in TypeScript per un oggetto dotato di proprietà "firstname", "lastname", e "age".
interface Person {
  firstname: string
  lastname: string
  age: number
}

// 14) Crea un'interfaccia per un utente con email obbligatoria e telefono opzionale.
interface User {
  email: string | number
  telefono?: number
}

// 15) Crea un array tipizzato di oggetti "Studente" con nome e voto.
const studenti: { nome: string; voto: number }[] = [
  { nome: "Luca", voto: 6 },
  { nome: "Maria", voto: 8 },
  { nome: "Giulia", voto: 10 },
]

// 16) Crea un'interfaccia base "Veicolo" e estendila per creare "Auto".
interface Veicolo {}

interface Auto extends Veicolo {}

// 17) Crea un oggetto che implementi l'interfaccia Auto.
const myCar: Auto = {}

// 18) Cosa sono i Generics in TypeScript?
// I generics permettono di definire funzioni, classi o interfacce che sono in grado
// di lavorare con diversi tipi di dati.

// 19) È possibile avere più tipi generici in un'interfaccia?
// Certo è possibile, i parametri vengono divisi e poi nell'oggetto vengono richiamati quando tornano utili.

// 20) Crea un'interfaccia generica per una risposta API.
interface ApiRes<D> {
  success: boolean
  data: D
  message?: string
}
