/* Un programa posee un array vacío de una dimensión, que se cargará con números enteros, aleatorios, entre 0 y 20. El tamaño del array se determinará con un número aleatorio entre 1 y 10. */

/*1-Una función sumará la primera mitad del array, si el tamaño del array es par. En el caso contrario, los sumará a todos. Informar solo la suma final. */

/*2-Una función determinará si el array contiene más número pares o impares. Informar. */

function sumarArray(arr) {
    let suma = 0;
    if (arr.length % 2 === 0) {
        for (let i = 0; i < arr.length / 2; i++) {
            suma += arr[i];
        }
    } else {
        for (let i = 0; i < arr.length; i++) {
            suma += arr[i];
        }
    }
    return suma;
}

function contarParesImpares(arr) {
    let pares = 0;
    let impares = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            pares++;
        } else {
            impares++;
        }
    }
    if (pares > impares) {
        return "El array contiene más números pares.";
    } else if (impares > pares) {
        return "El array contiene más números impares.";
    } else {
        return "El array contiene la misma cantidad de números pares e impares.";
    }
}


let array = [];

let tam = Math.floor(Math.random() * 10) + 1;
for (let i = 0; i < tam; i++) {
    array[i] = Math.floor(Math.random() * 21);
}

console.log("Array:", array);
console.log("Suma:", sumarArray(array));
console.log(contarParesImpares(array));
