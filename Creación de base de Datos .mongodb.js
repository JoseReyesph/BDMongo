// ==========================================
// BASE DE DATOS
// ==========================================

use("sistema_biblioteca");

// ==========================================
// COLECCIÓN: USUARIOS
// ==========================================

db.createCollection("usuarios", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: [
            "nombre",
            "email",
            "password",
            "rol",
            "estado"
],
    properties: {
    nombre: {
    bsonType: "string",
    description: "Nombre del usuario"
},
    email: {
      bsonType: "string",
      description: "Correo electrónico"
    },

    password: {
      bsonType: "string",
      description: "Contraseña del usuario"
    },

    rol: {
      bsonType: "string",
      enum: [
        "administrador",
        "gestion",
        "usuario"
      ],
      description: "Rol del usuario"
    },

    estado: {
      bsonType: "string",
      enum: [
        "activo",
        "inactivo"
      ],
      description: "Estado del usuario"
    },

    fecha_creacion: {
      bsonType: "date",
      description: "Fecha de creación del usuario"
    }
  }
}

}
});

// ==========================================
// ÍNDICES DE USUARIOS
// ==========================================

db.usuarios.createIndex(
{ email: 1 },
{ unique: true }
);

// ==========================================
// COLECCIÓN: ESTUDIANTES
// ==========================================

db.createCollection("estudiantes", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "carnet",
        "nombre",
        "telefono",
        "email",
        "direccion",
        "estado"
      ],
      properties: {
        carnet: {
          bsonType: "string",
          description: "Carnet único del estudiante"
        },

        nombre: {
          bsonType: "string",
          description: "Nombre completo del estudiante"
        },

        telefono: {
          bsonType: "string",
          description: "Número telefónico"
        },

        email: {
          bsonType: "string",
          description: "Correo electrónico"
        },

        direccion: {
          bsonType: "string",
          description: "Dirección del estudiante"
        },

        estado: {
          bsonType: "string",
          enum: [
            "activo",
            "suspendido"
          ],
          description: "Estado del estudiante"
        },

        fecha_registro: {
          bsonType: "date",
          description: "Fecha de registro"
        }
      }
    }
  }
});

// ==========================================
// ÍNDICES DE ESTUDIANTES
// ==========================================

// Carnet único
db.estudiantes.createIndex(
  { carnet: 1 },
  { unique: true }
);

// Email único
db.estudiantes.createIndex(
  { email: 1 },
  { unique: true }
);

// ==========================================
// COLECCIÓN: LIBROS
// ==========================================

db.createCollection("libros", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "titulo",
        "autor",
        "idioma",
        "estado",
        "editorial"
      ],
      properties: {

        titulo: {
          bsonType: "string",
          description: "Título del libro"
        },

        autor: {
          bsonType: "string",
          description: "Autor del libro"
        },

        idioma: {
          bsonType: "string",
          description: "Idioma del libro"
        },

        estado: {
          bsonType: "string",
          enum: [
            "activo",
            "inactivo"
          ],
          description: "Estado del libro"
        },

        editorial: {
          bsonType: "object",
          required: ["nombre"],
          properties: {

            nombre: {
              bsonType: "string",
              description: "Nombre de la editorial"
            },

            pais: {
              bsonType: "string",
              description: "País de la editorial"
            }

          }
        },

        categorias: {
          bsonType: "array",
          items: {
            bsonType: "string"
          },
          description: "Categorías del libro"
        },

        anio_publicacion: {
          bsonType: "int",
          description: "Año de publicación"
        },

        descripcion: {
          bsonType: "string",
          description: "Descripción del libro"
        },

        fecha_creacion: {
          bsonType: "date",
          description: "Fecha de creación del registro"
        }

      }
    }
  }
});

// ==========================================
// ÍNDICES DE LIBROS
// ==========================================

db.libros.createIndex(
  { titulo: 1 }
);

db.libros.createIndex(
  { autor: 1 }
);

// ==========================================
// COLECCIÓN: COPIAS
// ==========================================

db.createCollection("copias", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "libro_id",
        "codigo_ejemplar",
        "estado",
        "ubicacion"
      ],
      properties: {

        libro_id: {
          bsonType: "objectId",
          description: "Referencia al libro"
        },

        codigo_ejemplar: {
          bsonType: "string",
          description: "Código único del ejemplar"
        },

        estado: {
          bsonType: "string",
          enum: [
            "disponible",
            "prestado",
            "reservado",
            "mantenimiento"
          ],
          description: "Estado de la copia"
        },

        ubicacion: {
          bsonType: "string",
          description: "Ubicación física del ejemplar"
        },

        fecha_registro: {
          bsonType: "date",
          description: "Fecha de registro del ejemplar"
        }

      }
    }
  }
});

// ==========================================
// ÍNDICES DE COPIAS
// ==========================================

// Código único de ejemplar
db.copias.createIndex(
  { codigo_ejemplar: 1 },
  { unique: true }
);

// Consultas por libro
db.copias.createIndex(
  { libro_id: 1 }
);

// ==========================================
// COLECCIÓN: PRESTAMOS
// ==========================================

db.createCollection("prestamos", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "estudiante_id",
        "copia_id",
        "fecha_prestamo",
        "fecha_limite",
        "estado"
      ],
      properties: {

        estudiante_id: {
          bsonType: "objectId",
          description: "Referencia al estudiante"
        },

        copia_id: {
          bsonType: "objectId",
          description: "Referencia a la copia prestada"
        },

        fecha_prestamo: {
          bsonType: "date",
          description: "Fecha en que se realizó el préstamo"
        },

        fecha_limite: {
          bsonType: "date",
          description: "Fecha máxima de devolución"
        },

        fecha_devolucion: {
          bsonType: "date",
          description: "Fecha real de devolución"
        },

        estado: {
          bsonType: "string",
          enum: [
            "activo",
            "devuelto",
            "vencido"
          ],
          description: "Estado del préstamo"
        },

        multa: {
          bsonType: "object",
          properties: {

            monto: {
              bsonType: ["double", "int"],
              description: "Monto de la multa"
            },

            motivo: {
              bsonType: "string",
              description: "Motivo de la multa"
            },

            fecha_generacion: {
              bsonType: "date",
              description: "Fecha de generación"
            },

            estado: {
              bsonType: "string",
              enum: [
                "pendiente",
                "pagada",
                "anulada"
              ],
              description: "Estado de la multa"
            },

            fecha_pago: {
              bsonType: "date",
              description: "Fecha de pago"
            }
          }
        }

      }
    }
  }
});

// ==========================================
// ÍNDICES DE PRESTAMOS
// ==========================================

// Buscar préstamos por estudiante
db.prestamos.createIndex(
  { estudiante_id: 1 }
);

// Buscar préstamos por copia
db.prestamos.createIndex(
  { copia_id: 1 }
);

// Consultar préstamos por estado
db.prestamos.createIndex(
  { estado: 1 }
);
// Consultar en conjunto  
db.prestamos.createIndex(
  {
    estudiante_id: 1,
    estado: 1
  }
);

// ==========================================
// COLECCIÓN: RESERVAS
// ==========================================

db.createCollection("reservas", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "estudiante_id",
        "libro_id",
        "fecha_reserva",
        "estado"
      ],
      properties: {

        estudiante_id: {
          bsonType: "objectId",
          description: "Referencia al estudiante"
        },

        libro_id: {
          bsonType: "objectId",
          description: "Referencia al libro reservado"
        },

        fecha_reserva: {
          bsonType: "date",
          description: "Fecha en que se realizó la reserva"
        },

        estado: {
          bsonType: "string",
          enum: [
            "activa",
            "cancelada",
            "completada",
            "expirada"
          ],
          description: "Estado de la reserva"
        },

        fecha_expiracion: {
          bsonType: "date",
          description: "Fecha límite de la reserva"
        }

      }
    }
  }
});

// ==========================================
// ÍNDICES DE RESERVAS
// ==========================================

// Consultas por estudiante
db.reservas.createIndex(
  { estudiante_id: 1 }
);

// Consultas por libro
db.reservas.createIndex(
  { libro_id: 1 }
);

// Consultas por estado
db.reservas.createIndex(
  { estado: 1 }
);

