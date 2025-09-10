/*

const matriz=[
    [2,4,6],
    [1,3,5],
    [3,7,11]
]


const matriz2=[
    ["a","b"],
    ["c","d"],
    [" "," "," "]
]

console.log(matriz[0][0]);  //(Mostrariamos el elemento 0 (Fila) y 0 (Columna) de una matriz)


// matriz2[n]; (Devuelve un vector o array)

//matriz2[0][0];

//matriz2[0].push("z");

//matriz2[1].push(" ");

//matriz2.push([" ", " "]);   (Me hace una fila nueva)

//matriz[0][0].push; (ESTO ESTÁ MAL, NO HAY QUE HACERLO)

//"a".push();   (ESTO ESTÁ MAL, NO HAY QUE HACERLO)


for(let filas=0;filas<matriz.length;filas++){
    for(let col=0;col<matriz.length;col++){
        console.log(matriz[filas][col]);
    }
}


console.table(matriz); 


const numeros=[];
for(let i=0;i<100;i++){
    numeros.push(console.log(Math.floor(Math.random()*101)));
}
console.log(numeros);

*/







/* 
Crear una matriz 4x4 con valores definidos por ustedes, y una función deberá calcular la suma de todos sus elementos,
Que se mostrarán en el programa principal.
*/

/*

//Funciones

function sumar4x4(matriz4x4) { //Agregar una función que reutilice matrizx4x4 y calcule el promedio
    for (let fila = 0; fila < 4; fila++) {
        for (let col = 0; col < 4; col++) {
            suma += matriz4x4[fila][col];
        }
    }
    return suma;
}

//function prom1(promedio) {
    //let promedio;
    //promedio= sumar4x4(matriz4x4) / 4;
    //console.log("El promedio de la matriz es: ", promedio);
//}

function prom2(matriz4x4){
    return sumar4x4(matriz4x4)/16
}

//Variables
let suma = 0;
//let promedio=0;
const matriz4x4 = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [10, 11, 23, 40],
    [30, 38, 49, 50]
]

//Programa principal

// console.log(sumar4x4(matriz4x4));

console.log(prom2(matriz4x4));

*/

const matriz=[];  //Quiero crear una matriz de 7x7 de números aleatorios enteros entre 0 y 50

for(let fila=0;fila<7;fila++){
    matriz[fila]=[];
    for(let col=0;col<7;col++){
        matriz[fila][col]=(Math.floor(Math.random()*51))
    }
}
console.table(matriz);