/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per visualizzare l'output, lancia il file HTML a cui è collegato e apri la console dagli strumenti di sviluppo del browser. 
- Utilizza dei console.log() per testare le tue variabili e/o i risultati delle espressioni che stai creando.
*/

/* ESERCIZIO 1
    Dato il seguente array, scrivi del codice per stampare ogni elemento dell'array in console.
*/
const pets = ["dog", "cat", "hamster", "redfish"];
for (let i = 0; i < pets.length; i++) {
  console.log(pets[i]);
}

/* ESERCIZIO 2
    Scrivi del codice per ordinare alfabeticamente gli elementi dell'array "pets".
*/
pets.sort(); //sort mi permette di mettere in oridne alfabetico
console.log(pets);

/* ESERCIZIO 3
    Scrivi del codice per stampare nuovamente in console gli elementi dell'array "pets", questa volta in ordine invertito.
*/
pets.reverse();
console.log(pets);
/* ESERCIZIO 4
    Scrivi del codice per spostare il primo elemento dall'array "pets" in ultima posizione.
*/

/* ESERCIZIO 5
    Dato il seguente array di oggetti, scrivi del codice per aggiungere ad ognuno di essi una proprietà "licensePlate" con valore a tua scelta.
*/
const cars = [
  {
    brand: "Ford",
    model: "Fiesta",
    color: "red",
    trims: ["titanium", "st", "active"],
  },
  {
    brand: "Peugeot",
    model: "208",
    color: "blue",
    trims: ["allure", "GT"],
  },
  {
    brand: "Volkswagen",
    model: "Polo",
    color: "black",
    trims: ["life", "style", "r-line"],
  },
];

cars[0].licensePlate = "GA753AB";
cars[1].licensePlate = "CA123CZ";
cars[2].licensePlate = "YG454CS";

//Eseguo un ciclo su tutta la lunghezza dell'array per ristampare solo la licensePlate.
for (let i = 0; i < cars.length; i++) {
  console.log(cars[i].licensePlate);
}

/* ESERCIZIO 6
    Scrivi del codice per aggiungere un nuovo oggetto in ultima posizione nell'array "cars", rispettando la struttura degli altri elementi.
    Successivamente, rimuovi l'ultimo elemento della proprietà "trims" da ogni auto.
*/
cars.push({
  brand: "Fiat",
  model: "Business",
  color: "nero",
  trims: ["zero"],
});
console.log(cars);

//Eseguo ciclo for che mi permette di eliminare con il metodo Pop degli Array l'ultimo elemento.

for (let i = 0; i < cars.length; i++) {
  cars[i].trims.pop();
  console.log(cars[i].trims);
}

/* ESERCIZIO 7
    Scrivi del codice per salvare il primo elemento della proprietà "trims" di ogni auto nel nuovo array "justTrims", sotto definito.
*/
const justTrims = [];
for (let i = 0; i < cars.length; i++) {
  justTrims.push(cars[i].trims[0]);
}
console.log(justTrims);

/* ESERCIZIO 8
    Cicla l'array "cars" e costruisci un if/else statament per mostrare due diversi messaggi in console. Se la prima lettera della proprietà
    "color" ha valore "b", mostra in console "Fizz". Altrimenti, mostra in console "Buzz".
*/

for (let i = 0; i < cars.length; i++) {
  if (cars[i].color[0] === "b") {
    console.log("Fizz");
  } else {
    console.log("Buzz");
  }
}

/* ESERCIZIO 9
    Utilizza un ciclo while per stampare in console i valori del seguente array numerico fino al raggiungimento del numero 32.
*/
const numericArray = [
  6, 90, 45, 75, 84, 98, 35, 74, 31, 2, 8, 23, 100, 32, 66, 313, 321, 105,
];

//Utilizziamo il ciclo while per effettuare giri un numero indefinito di volte, a differenza di for.
let i = 0;

while (numericArray[i] !== 32) {
  console.log(numericArray[i]);
  i++;
}

console.log(numericArray[i]); //(?) ho fatto delle ricerche, ma non ne sono sicura!

/* ESERCIZIO 10
    Partendo dall'array fornito e utilizzando un costrutto switch, genera un nuovo array composto dalle posizioni di ogni carattere all'interno
    dell'alfabeto italiano.
    es. [f, b, e] --> [6, 2, 5]
*/
const charactersArray = ["g", "n", "u", "z", "d"];
let posizionelettere = [];

for (let i = 0; i < charactersArray.length; i++) {
  switch (charactersArray[i]) {
    case "a":
      posizionelettere.push(1);
      break;
    case "b":
      posizionelettere.push(2);
      break;
    case "c":
      posizionelettere.push(3);
      break;
    case "d":
      posizionelettere.push(4);
      break;
    case "e":
      posizionelettere.push(5);
      break;
    case "f":
      posizionelettere.push(6);
      break;
    case "g":
      posizionelettere.push(7);
      break;
    case "h":
      posizionelettere.push(8);
      break;
    case "i":
      posizionelettere.push(9);
      break;
    case "j":
      posizionelettere.push(10);
      break;
    case "k":
      posizionelettere.push(11);
      break;
    case "l":
      posizionelettere.push(12);
      break;
    case "m":
      posizionelettere.push(13);
      break;
    case "n":
      posizionelettere.push(14);
      break;
    case "o":
      posizionelettere.push(15);
      break;
    case "p":
      posizionelettere.push(16);
      break;
    case "q":
      posizionelettere.push(17);
      break;
    case "r":
      posizionelettere.push(18);
      break;
    case "s":
      posizionelettere.push(19);
      break;
    case "t":
      posizionelettere.push(20);
      break;
    case "u":
      posizionelettere.push(21);
      break;
    case "v":
      posizionelettere.push(22);
      break;
    case "w":
      posizionelettere.push(23);
      break;
    case "x":
      posizionelettere.push(24);
      break;
    case "y":
      posizionelettere.push(25);
      break;
    case "z":
      posizionelettere.push(26);
      break;
  }
}

console.log(posizionelettere);
//Come il costrutto if/else "switch" è un modo più ordinato di scrivere il codice, viene definito (sugar coating)
