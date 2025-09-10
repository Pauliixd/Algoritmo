//Un programa que tiene un aray, invocará un procedimiento que cargará elementos de tipo array, con 3 elementos numéricos aleatorios (de 0 a 10), hasta que la suma de dichos elementos sea mayor a 20

function cargarArray(array) {
    let suma = 0;
    while (suma <= 20) {
        let elemento = Math.floor(Math.random() * 11);
        array.push(elemento);
        suma += elemento;
    }
}

let miArray = [];
cargarArray(miArray);
console.log("Array cargado:", miArray);