// ==========================================
// BASE DE DATOS
// ==========================================

use("sistema_biblioteca");

// ==========================================
// CONSULTAS BASICAS
// ==========================================

// ==========================================
// 1. CONSULTAS CON FILTROS SIMPLES (3)
// ==========================================

// Consulta 1: Buscar todos los estudiantes activos

use("sistema_biblioteca");

db.estudiantes.find({
  estado: "activo"
});

// Consulta 2: Buscar todos los libros escritos por Gabriel García Márquez

use("sistema_biblioteca");

db.libros.find({
  autor: "Gabriel Garcia Marquez"
});

// Consulta 3: Buscar las copias que están prestadas

use("sistema_biblioteca");

db.copias.find({
  estado: "prestado"
});

// ==========================================
// 2. CONSULTAS CON OPERADORES DE COMPARACIÓN (3)
// ==========================================

// Consulta 4: Buscar libros publicados después de 1950

use("sistema_biblioteca");

db.libros.find({
  anio_publicacion: {
    $gt: 1950
  }
});

// Consulta 5: Buscar multas mayores a $4.00

use("sistema_biblioteca");

db.prestamos.find({
  "multa.monto": {
    $gt: 4
  }
});

// Consulta 6: Buscar libros publicados entre 1900 y 2000

use("sistema_biblioteca");

db.libros.find({
  anio_publicacion: {
    $gte: 1900,
    $lte: 2000
  }
});

// ==========================================
// 3. CONSULTAS CON OPERADORES LOGICOS (3)
// ==========================================

// Consulta 7: Buscar libros que estén activos y escritos en español

use("sistema_biblioteca");

db.libros.find({
  $and: [
    { estado: "activo" },
    { idioma: "Español" }
  ]
});

// Consulta 8: Buscar copias que estén prestadas o reservadas

use("sistema_biblioteca");

db.copias.find({
  $or: [
    { estado: "prestado" },
    { estado: "reservado" }
  ]
});

// Consulta 9: Buscar préstamos que no estén devueltos

use("sistema_biblioteca");

db.prestamos.find({
  estado: {
    $ne: "devuelto"
  }
});

// ==========================================
// 4. CONSULTAS CON PROYECCION (3)
// ==========================================

// Consulta 10: Mostrar únicamente nombre y correo de los usuarios

use("sistema_biblioteca");

db.usuarios.find(
  {},
  {
    nombre: 1,
    email: 1,
    _id: 0
  }
);

// Consulta 11: Mostrar únicamente título y autor de los libros

use("sistema_biblioteca");

db.libros.find(
  {},
  {
    titulo: 1,
    autor: 1,
    _id: 0
  }
);

// Consulta 12: Mostrar carnet y nombre de los estudiantes

use("sistema_biblioteca");

db.estudiantes.find(
  {},
  {
    carnet: 1,
    nombre: 1,
    _id: 0
  }
);

// ==========================================
// 5. CONSULTAS CON SORT (2)
// ==========================================

// Consulta 13: Mostrar los libros ordenados por año de publicación (ascendente)

use("sistema_biblioteca");

db.libros.find().sort({
  anio_publicacion: 1
});

// Consulta 14: Mostrar estudiantes ordenados alfabéticamente por nombre

use("sistema_biblioteca");

db.estudiantes.find().sort({
  nombre: 1
});

// ==========================================
// 6. CONSULTAS CON LIMIT (2)
// ==========================================

// Consulta 15: Mostrar únicamente los primeros 5 estudiantes

use("sistema_biblioteca");

db.estudiantes.find().limit(5);

// Consulta 16: Mostrar únicamente los primeros 3 libros

use("sistema_biblioteca");

db.libros.find().limit(3);

// ==========================================
// 7. CONSULTAS SOBRE OBJETOS EMBEBIDOS (2)
// ==========================================

// Consulta 17: Buscar préstamos con multas pendientes

use("sistema_biblioteca");

db.prestamos.find({
  "multa.estado": "pendiente"
});

// Consulta 18: Buscar préstamos cuya multa sea mayor a $3.00

use("sistema_biblioteca");

db.prestamos.find({
  "multa.monto": {
    $gt: 3
  }
});

// ==========================================
// 8. CONSULTAS SOBRE ARREGLOS (2)
// ==========================================

// Consulta 19: Buscar libros de la categoría Fantasía

use("sistema_biblioteca");

db.libros.find({
  categorias: "Fantasia"
});

// Consulta 20: Buscar libros que pertenezcan a la categoría Novela

use("sistema_biblioteca");

db.libros.find({
  categorias: "Novela"
});