//crear una matriz de números aleatorios, de dimensión 10x10, a través de un procedimiento. Una función determinara el mayor valor y otra el menor valor. Todo se informará mediante el programa principal.
//numeros aleatorios hasta 700

function crearMatriz() {
    let matriz = [];
    for (let i = 0; i < 10; i++) {
        matriz[i] = [];
        for (let j = 0; j < 10; j++) {
            matriz[i][j] = Math.floor(Math.random() * 701);
        }
    }
    return matriz;
}

/*
function crearMatriz(matriz) {
    for (let i = 0; i < 10; i++) {
        matriz[i] = [];
        for (let j = 0; j < 10; j++) {
            matriz[i][j] = Math.floor(Math.random() * 701);
        }
    }
}
despues en el codigo principal: 
let miMatriz = [];
crearMatriz(miMatriz); 
console.table(miMatriz);
*/

function encontrarMaximo(matriz) {
    let maximo = matriz[0][0]; //podria hacer maximo=0
    for (let i = 0; i < matriz.length; i++) {
        for (let j = 0; j < matriz[0].length; j++) {
            if (matriz[i][j] > maximo) {
                maximo = matriz[i][j];
            }
        }
    }
    return maximo;
}

function encontrarMinimo(matriz) {
    let minimo = 700;
    for (let i = 0; i < matriz.length; i++) {
        for (let j = 0; j < matriz[i].length; j++) {
            if (matriz[i][j] < minimo) {
                minimo = matriz[i][j];
            }
        }
    }
    return minimo;
}

//Reutilizando el procedimiento de carga anterior. Definir un programa donde una función cuente la cantidad de veces que aparecen el 5. Informar


function contarCinco(matriz) {
    let contador = 0;
    for (let i = 0; i < matriz.length; i++) {
        for (let j = 0; j < matriz[i].length /*10*/ ; j++) {
            if (matriz[i][j] == 5) {
                contador++;
            }
        }
    }
    return contador;
}

let matriz = crearMatriz();
console.table(matriz);
console.log("Máximo:", encontrarMaximo(matriz));
console.log("Mínimo:", encontrarMinimo(matriz));
console.log("Cantidad de 5:", contarCinco(matriz));