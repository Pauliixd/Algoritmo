//definir un procedimiento que realice una venta, la cual debera actualizar la cantidad de los productos vendidos y mostrar por pantalla el precio total a pagar. El usuario prodra adquirir uno o mas productos del mismo tipo o distintos. Para realizar cada venta, debera asegurarse, que haya productos suficientes, para la misma.

//definir un procedimiento que permita actualizar las cantidades cuando se repone un producto. debera informar que cantidad habia previamente (las cuales deben almacenarse en un nuevo array, en el mismo orden que en los productos, al momento de ingresar al procedimiento) y cual es la nueva cantidad para todos los productos indistintamente si se actualizaron o no 

//Integrar en un solo programa. El programa principal debera preguntar la opcion de realizar una venta, una reposicion o salir, teniendo en cuenta, que se podra hacer las dos primeras hasta que se elija salir.

//Sofy y Pau realizaron todo en conjunto

//Funciones y procedimiento 

function venta(prod){
    let op;
    let total = 0;
    let prodVendido = 0;
    let continuar;

    do {
        op = +prompt("¿Qué quiere comprar? \n 1 - Caramelo \n 2 - Alfajor \n 3 - Chocolate");
        prodVendido = +prompt("¿Cuántos quiere comprar?");

        let indice = op - 1;

        if (indice >= 0 && indice < prod.length) {
            if (prodVendido <= prod[indice].cantidad) {
                total += prodVendido * prod[indice].precio;
                prod[indice].cantidad -= prodVendido;
                console.log("Compra realizada de:", prod[indice].nombre);
            } else {
                console.log("No hay stock suficiente de", prod[indice].nombre);
            }
        } else {
            console.log("Opción inválida");
        }

        continuar = prompt("¿Desea seguir comprando? (si / no)");

    } while (continuar.toLowerCase() == "si");

    console.log("El precio total es: ", total);
}

// Función para actualizar el stock
function actualizar(prod) {
    let op;
    let cantidades;
    let i;
    let cantAnt = [];

    // Guardar cantidades previas
    for (i = 0; i < prod.length; i++) {
        cantAnt[i] = prod[i].cantidad; //tambien hubieramos puesto cantAnt.push(prod[i].cantidad)
    }

    op = +prompt("¿Qué producto desea actualizar? \n 1 - Caramelo \n 2 - Alfajor \n 3 - Chocolate");
    cantidades = +prompt("¿Cuántas unidades desea reponer?");

    let indice = op - 1;

    if (indice >= 0 && indice < prod.length) {
        console.log("La cantidad previa de", prod[indice].nombre, "es:", cantAnt[indice]);
        prod[indice].cantidad += cantidades;
        console.log("La nueva cantidad de", prod[indice].nombre, "es:", prod[indice].cantidad);
    } else {
        console.log("Opción inválida");
    }

    console.log("\nResumen de cantidades:");
    for (i = 0; i < prod.length; i++) {
        console.log(prod[i].nombre + ": antes = " + cantAnt[i] + ", ahora = " + prod[i].cantidad);
    }
}

// Variables
let productos = [
    {   "nombre": "caramelo", 
        "marca": "arcor", "cantidad": 25, 
        "precio": 1 },
    { "nombre": "alfajor", 
        "marca": "guaymallen", "cantidad": 40, 
        "precio": 30 },
    { "nombre": "chocolate", 
        "marca": "felfort", 
        "cantidad": 12, 
        "precio": 45 }
];

let op;

// Programa principal
do {
    op = +prompt("¿Qué desea hacer? \n 1 - Venta \n 2 - Reposición \n 3 - Salir");
    switch (op) {
        case 1:
            venta(productos);
            break;
        case 2:
            actualizar(productos);
            break;
        case 3:
            console.log("Saliste del sistema.");
            break;
        default:
            console.log("Opción inválida");
            break;
    }
} while (op != 3);

