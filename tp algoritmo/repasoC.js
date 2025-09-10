/*Un programa debe cargar elementos a su inventario. Cada elemento tiene nombre, código */

/* Cada vez que se quiera realizar la carga, deberá llamarse a un procedimiento que lo realice, teniendo en cuenta que pueden ingresarse muchos elementos a la vez con el mismo nombre, pero con diferente código (por ejemplo, {"nombre" : "control remoto" "codigo" : 1} , {"nombre" : "control remoto" "codigo" : 2}). El código deberá ser un número que se autoincremente a medida que se ingresen elementos y el nombre se ingresará por teclado. */

/* Como máximo se podrán cargar 15 registros, en el caso contrario deberá informarse en el por el programa principal. Esta comprobación deberá hacerse a través de una función. */


// Funcion
function hayEspacio() {
  return inventario.length < 15; //true o false
}

// Procedure
function cargarElemento(nombre, cantidad) {

  for (let i = 0; i < cantidad; i++) {
    if (hayEspacio()) {
      let elemento = {
        nombre: nombre.toUpperCase(), // mayúsculas
        codigo: codigoActual
      };
      inventario.push(elemento);
      codigoActual++;
    } else {
      console.log("Se alcanzó el límite de 15 registros. No se pudieron cargar todos los elementos.");
      break; // Salir del bucle
    }
  }
}

let inventario = [];
let codigoActual = 1;

// Programa principal
cargarElemento("control remoto", 2);
cargarElemento("teclado", 9);
cargarElemento("mouse", 11); 

console.log("Inventario final:");
console.table(inventario);




