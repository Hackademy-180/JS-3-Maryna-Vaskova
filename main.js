// Esercizio 1

function ugualianza(argomento1, argomento2) {
    if(argomento1 === argomento2){
        return "TRUE"
    }else{
        return "FALSE"
    }
}
console.log(ugualianza("ciao", "ciao"));
console.log(ugualianza("ciao", "hola"));

// Esercizio 2

let num1 = 5;
let num2 = 2;

function addizione(numero1, numero2){
    let somma = numero1 + numero2;
    return somma;
}

let risultatoAdd = addizione(num1, num2);
console.log(risultatoAdd);

function subt(numero1, numero2){
    let sottrazione = numero1 - numero2;
    return sottrazione;
}

let risultatoSub = subt(num1, num2);
console.log(risultatoSub);

function dived(numero1, numero2){
    let divisione = numero1 / numero2;
    return divisione;
}

let risultatoDiv = dived(num1, num2);
console.log(risultatoDiv);

function mult(numero1, numero2){
    let moltiplicazione = numero1 * numero2;
    return moltiplicazione;
}

let risultatoMult = mult(num1, num2);
console.log(risultatoMult);

// Esercizio 3

let lato1 = prompt("Inserisci il primo lato");
let lato2 = prompt("Inserisci il secondo lato");
let lato3 = prompt("Inserisci il terzo lato");

function triangolo(a, b, c){

    if(a === b && a === c && b === c){
        return "Equilatero";
    }else if (a === b || a === c || b === c){
        return "Isoscele";
    }else {
        return "Scaleno";
    }
}

let risultato = triangolo(lato1, lato2, lato3);
console.log(risultato);
