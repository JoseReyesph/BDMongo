// ==========================================
// BASE DE DATOS
// ==========================================

use("sistema_biblioteca");

// ==========================================
// CONSULTAS DE AGREGACION
// ==========================================

// ==========================================
// 1. OPERADOR $MATCH (5)
// ==========================================

// Consulta 1: Obtener todos los libros en español

use("sistema_biblioteca")

db.libros.aggregate([
  {
    $match: {
      idioma: "Español"
    }
  }
]);

// Consulta 2: Obtener préstamos vencidos

use("sistema_biblioteca")

db.prestamos.aggregate([
  {
    $match: {
      estado: "vencido"
    }
  }
]);

// Consulta 3: Obtener copias disponibles

use("sistema_biblioteca")

db.copias.aggregate([
  {
    $match: {
      estado: "disponible"
    }
  }
]);

// Consulta 4: Obtener reservas activas

use("sistema_biblioteca")

db.reservas.aggregate([
  {
    $match: {
      estado: "activa"
    }
  }
]);

// Consulta 5: Obtener usuarios con rol administrador

use("sistema_biblioteca")

db.usuarios.aggregate([
  {
    $match: {
      rol: "administrador"
    }
  }
]);

// ==========================================
// 2. OPERADOR $GROUP (5)
// ==========================================

// Consulta 1: Contar estudiantes por estado

use("sistema_biblioteca")

db.estudiantes.aggregate([
  {
    $group: {
      _id: "$estado",
      total: {
        $sum: 1
      }
    }
  }
]);

// Consulta 2: Contar libros por idioma

use("sistema_biblioteca")

db.libros.aggregate([
  {
    $group: {
      _id: "$idioma",
      total: {
        $sum: 1
      }
    }
  }
]);

// Consulta 3: Contar copias por estado

use("sistema_biblioteca")

db.copias.aggregate([
  {
    $group: {
      _id: "$estado",
      total: {
        $sum: 1
      }
    }
  }
]);

// Consulta 9: Contar préstamos por estado

use("sistema_biblioteca")

db.prestamos.aggregate([
  {
    $group: {
      _id: "$estado",
      total: {
        $sum: 1
      }
    }
  }
]);

// Consulta 10: Contar reservas por estado

use("sistema_biblioteca")


db.reservas.aggregate([
  {
    $group: {
      _id: "$estado",
      total: {
        $sum: 1
      }
    }
  }
]);

// ==========================================
// 3. OPERADOR $SORT (5)
// ==========================================

// Consulta 1: Ordenar libros por año de publicación

use("sistema_biblioteca")

db.libros.aggregate([
  {
    $sort: {
      anio_publicacion: 1
    }
  }
]);

// Consulta 2: Ordenar estudiantes por nombre

use("sistema_biblioteca")

db.estudiantes.aggregate([
  {
    $sort: {
      nombre: 1
    }
  }
]);

// Consulta 3: Ordenar reservas por fecha de reserva

use("sistema_biblioteca")

db.reservas.aggregate([
  {
    $sort: {
      fecha_reserva: -1
    }
  }
]);

// Consulta 4: Ordenar préstamos por fecha límite

use("sistema_biblioteca")

db.prestamos.aggregate([
  {
    $sort: {
      fecha_limite: 1
    }
  }
]);

// Consulta 5: Ordenar usuarios por fecha de creación

use("sistema_biblioteca")

db.usuarios.aggregate([
  {
    $sort: {
      fecha_creacion: 1
    }
  }
]);

// ==========================================
// 4. OPERADOR $LIMIT (5)
// ==========================================

// Consulta 1: Mostrar los primeros 3 libros

use("sistema_biblioteca")

db.libros.aggregate([
  {
    $limit: 3
  }
]);

// Consulta 2: Mostrar los primeros 5 estudiantes

use("sistema_biblioteca")

db.estudiantes.aggregate([
  {
    $limit: 5
  }
]);

// Consulta 3: Mostrar las primeras 2 reservas

use("sistema_biblioteca")

db.reservas.aggregate([
  {
    $limit: 2
  }
]);

// Consulta 4: Mostrar los primeros 4 préstamos

use("sistema_biblioteca")

db.prestamos.aggregate([
  {
    $limit: 4
  }
]);

// Consulta 5: Mostrar los primeros 3 usuarios

use("sistema_biblioteca")

db.usuarios.aggregate([
  {
    $limit: 3
  }
]);

// ==========================================
// 5. $LOOKUP (5)
// ==========================================

// Consulta 1: Mostrar préstamos junto con datos del estudiante

use("sistema_biblioteca")

db.prestamos.aggregate([
  {
    $lookup: {
      from: "estudiantes",
      localField: "estudiante_id",
      foreignField: "_id",
      as: "estudiante"
    }
  }
]);

// Consulta 2: Mostrar préstamos junto con datos de la copia

use("sistema_biblioteca")

db.prestamos.aggregate([
  {
    $lookup: {
      from: "copias",
      localField: "copia_id",
      foreignField: "_id",
      as: "copia"
    }
  }
]);

// Consulta 3: Mostrar reservas con información del estudiante

use("sistema_biblioteca")

db.reservas.aggregate([
  {
    $lookup: {
      from: "estudiantes",
      localField: "estudiante_id",
      foreignField: "_id",
      as: "estudiante"
    }
  }
]);

// Consulta 4: Mostrar reservas con información del libro

use("sistema_biblioteca")

db.reservas.aggregate([
  {
    $lookup: {
      from: "libros",
      localField: "libro_id",
      foreignField: "_id",
      as: "libro"
    }
  }
]);

// Consulta 5: Mostrar copias junto con información del libro

use("sistema_biblioteca")

db.copias.aggregate([
  {
    $lookup: {
      from: "libros",
      localField: "libro_id",
      foreignField: "_id",
      as: "libro"
    }
  }
]);

// ==========================================
// 6. PIPELINES COMBINADOS (5)
// ==========================================

// Consulta 1: Cantidad de préstamos por estado ordenados de mayor a menor

use("sistema_biblioteca")

db.prestamos.aggregate([
  {
    $group: {
      _id: "$estado",
      total: {
        $sum: 1
      }
    }
  },
  {
    $sort: {
      total: -1
    }
  }
]);

// Consulta 2: Cantidad de copias por estado ordenadas

use("sistema_biblioteca")

db.copias.aggregate([
  {
    $group: {
      _id: "$estado",
      total: {
        $sum: 1
      }
    }
  },
  {
    $sort: {
      total: -1
    }
  }
]);

// Consulta 3: Mostrar los 3 libros más antiguos

use("sistema_biblioteca")

db.libros.aggregate([
  {
    $sort: {
      anio_publicacion: 1
    }
  },
  {
    $limit: 3
  }
]);

// Consulta 4: Mostrar estudiantes que tienen préstamos vencidos

use("sistema_biblioteca")

db.prestamos.aggregate([
  {
    $match: {
      estado: "vencido"
    }
  },
  {
    $lookup: {
      from: "estudiantes",
      localField: "estudiante_id",
      foreignField: "_id",
      as: "estudiante"
    }
  }
]);

// Consulta 5: Mostrar reservas activas junto con la información del libro reservado

use("sistema_biblioteca")

db.reservas.aggregate([
  {
    $match: {
      estado: "activa"
    }
  },
  {
    $lookup: {
      from: "libros",
      localField: "libro_id",
      foreignField: "_id",
      as: "libro"
    }
  }
]);