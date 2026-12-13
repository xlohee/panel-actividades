
const tareas = [
  { titulo: "Tomar Examen 1", prioridad: "alta", estado: "pendiente" },
  { titulo: "Comprar hilo dental", prioridad: "baja", estado: "completada" },
];


function esTituloValido(titulo) {
  return titulo.length >= 5 && titulo.length <= 90;
}

function crearTarea(titulo, prioridad) {
  if (!esTituloValido(titulo)) {
    console.log("Título no válido");
    return false;
  }
  tareas.push({ titulo: titulo, prioridad: prioridad, estado: "pendiente" });
  return true;
}

function contarPendientes() {
  return tareas.filter(t => t.estado === "pendiente").length;
}

function listar() {
  for (const t of tareas) {
    console.log(`${t.titulo} (${t.prioridad}) - ${t.estado}`);
  }
}

