const personas = [
  { nombre: "Juan", apellido: "Perez", dni: "12345678" },
  { nombre: "Ana", apellido: "Paez", dni: "98765432" }
];

// Seleccionamos el tbody
const tbody = document.querySelector("#ejemplo tbody");

// Recorremos el array y agregamos filas
personas.forEach(persona => {
  // Creamos una fila
  const tr = document.createElement("tr");

  // Creamos celdas y agregamos el contenido
  const tdNombre = document.createElement("td");
  tdNombre.textContent = persona.nombre;
  tr.appendChild(tdNombre);

  const tdApellido = document.createElement("td");
  tdApellido.textContent = persona.apellido;
  tr.appendChild(tdApellido);

  const tdDni = document.createElement("td");
  tdDni.textContent = persona.dni;
  tr.appendChild(tdDni);

  // Agregamos la fila al tbody
  tbody.appendChild(tr);
});
