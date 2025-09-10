/*b)Se tiene un array de 10 registros, con nombre y apellido. Una función debe determinar cuántas letras “A” hay en total entre todos los valores.
*/

/* 1.Los registros deben cargarse por teclado, mediante un procedimiento y todo debe almacenarse en mayúsculas*/

/* 2.En el caso de haber más de 10 letras “A”, una función deberá concatenar los primeros 5 nombres */

function contarLetrasA(registros){
    let contador = 0;
    for (let i = 0; i < registros.length; i++) {
        contador += registros[i].split("A").length - 1;
    }
    return contador;
}

function cargarRegistros() {
    let registros = [];
    for (let i = 0; i < 10; i++) {
        let nombre = prompt("Ingrese el nombre y apellido:");
        registros.push(nombre.toUpperCase());
    }
    return registros;
}

function concatenarPrimerosNombres(registros) {
    
}

let registros = cargarRegistros()
console.log("Registros cargados:", registros);
let cantidadLetrasA = contarLetrasA(registros);

if (cantidadLetrasA > 10) {
    let concatenados = concatenarPrimerosNombres(registros);
    console.log("Los primeros 5 nombres concatenados son: " + concatenados);
}


