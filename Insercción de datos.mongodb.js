// ==========================================
// BASE DE DATOS
// ==========================================

use("sistema_biblioteca");

// ==========================================
// Insercción de dats colección usuarios
// ==========================================

db.usuarios.insertMany([
{
nombre: "Alejandro Cruz",
email: "[alejandro@gmail.com](mailto:alejandro@gmail.com)",
password: "admin123",
rol: "administrador",
estado: "activo",
fecha_creacion: ISODate("2026-06-14")
},
{
nombre: "Esau Martinez",
email: "[esau@gmail.com](mailto:esau@gmail.com)",
password: "gestion123",
rol: "gestion",
estado: "activo",
fecha_creacion: ISODate("2026-06-14")
},
{
nombre: "Bryan Bonilla",
email: "[bryan@gmail.com](mailto:bryan@gmail.com)",
password: "usuario123",
rol: "usuario",
estado: "activo",
fecha_creacion: ISODate("2026-06-14")
}
]);
// ==========================================
// Insercción de datos coleccion estudiantes
// ==========================================

db.estudiantes.insertMany([
{
carnet: "IS2024001",
nombre: "Juan Perez",
telefono: "7001-0001",
email: "[juan.perez@gmail.com](mailto:juan.perez@gmail.com)",
direccion: "La Union",
estado: "activo",
fecha_registro: ISODate("2026-06-14")
},
{
carnet: "IS2024002",
nombre: "Maria Lopez",
telefono: "7001-0002",
email: "[maria.lopez@gmail.com](mailto:maria.lopez@gmail.com)",
direccion: "San Miguel",
estado: "activo",
fecha_registro: ISODate("2026-06-14")
},
{
carnet: "IS2024003",
nombre: "Carlos Hernandez",
telefono: "7001-0003",
email: "[carlos.hernandez@gmail.com](mailto:carlos.hernandez@gmail.com)",
direccion: "Usulutan",
estado: "activo",
fecha_registro: ISODate("2026-06-14")
},
{
carnet: "IS2024004",
nombre: "Ana Martinez",
telefono: "7001-0004",
email: "[ana.martinez@gmail.com](mailto:ana.martinez@gmail.com)",
direccion: "La Union",
estado: "activo",
fecha_registro: ISODate("2026-06-14")
},
{
carnet: "IS2024005",
nombre: "Luis Rodriguez",
telefono: "7001-0005",
email: "[luis.rodriguez@gmail.com](mailto:luis.rodriguez@gmail.com)",
direccion: "San Salvador",
estado: "activo",
fecha_registro: ISODate("2026-06-14")
},
{
carnet: "IS2024006",
nombre: "Sofia Ramirez",
telefono: "7001-0006",
email: "[sofia.ramirez@gmail.com](mailto:sofia.ramirez@gmail.com)",
direccion: "La Union",
estado: "activo",
fecha_registro: ISODate("2026-06-14")
},
{
carnet: "IS2024007",
nombre: "Miguel Flores",
telefono: "7001-0007",
email: "[miguel.flores@gmail.com](mailto:miguel.flores@gmail.com)",
direccion: "Morazan",
estado: "activo",
fecha_registro: ISODate("2026-06-14")
},
{
carnet: "IS2024008",
nombre: "Valeria Gomez",
telefono: "7001-0008",
email: "[valeria.gomez@gmail.com](mailto:valeria.gomez@gmail.com)",
direccion: "San Miguel",
estado: "activo",
fecha_registro: ISODate("2026-06-14")
},
{
carnet: "IS2024009",
nombre: "Daniel Castro",
telefono: "7001-0009",
email: "[daniel.castro@gmail.com](mailto:daniel.castro@gmail.com)",
direccion: "La Union",
estado: "activo",
fecha_registro: ISODate("2026-06-14")
},
{
carnet: "IS2024010",
nombre: "Fernanda Cruz",
telefono: "7001-0010",
email: "[fernanda.cruz@gmail.com](mailto:fernanda.cruz@gmail.com)",
direccion: "Usulutan",
estado: "activo",
fecha_registro: ISODate("2026-06-14")
}
]);

// ==========================================
// Insercción de datos coleccion libros
// ==========================================

use("sistema_biblioteca");

db.libros.find().pretty();

db.libros.insertMany([
{
titulo: "Don Quijote de la Mancha",
autor: "Miguel de Cervantes",
idioma: "Español",
estado: "activo",
editorial: {
nombre: "Planeta",
pais: "España"
},
categorias: ["Novela", "Clasico"],
anio_publicacion: 1605,
descripcion: "Obra clásica de la literatura española.",
fecha_creacion: ISODate("2026-06-14")
},
{
titulo: "Cien años de soledad",
autor: "Gabriel Garcia Marquez",
idioma: "Español",
estado: "activo",
editorial: {
nombre: "Sudamericana",
pais: "Argentina"
},
categorias: ["Novela", "Realismo Magico"],
anio_publicacion: 1967,
descripcion: "Historia de la familia Buendía en Macondo.",
fecha_creacion: ISODate("2026-06-14")
},
{
titulo: "Harry Potter y la Piedra Filosofal",
autor: "J.K. Rowling",
idioma: "Español",
estado: "activo",
editorial: {
nombre: "Salamandra",
pais: "España"
},
categorias: ["Fantasia", "Aventura"],
anio_publicacion: 1997,
descripcion: "Primer libro de la saga Harry Potter.",
fecha_creacion: ISODate("2026-06-14")
},
{
titulo: "El Principito",
autor: "Antoine de Saint-Exupery",
idioma: "Español",
estado: "activo",
editorial: {
nombre: "Emece",
pais: "Argentina"
},
categorias: ["Infantil", "Filosofia"],
anio_publicacion: 1943,
descripcion: "Relato poético con enseñanzas sobre la vida.",
fecha_creacion: ISODate("2026-06-14")
},
{
titulo: "La Odisea",
autor: "Homero",
idioma: "Español",
estado: "activo",
editorial: {
nombre: "Gredos",
pais: "España"
},
categorias: ["Epica", "Clasico"],
anio_publicacion: -700,
descripcion: "Viaje de Odiseo de regreso a Ítaca.",
fecha_creacion: ISODate("2026-06-14")
},
{
titulo: "Romeo y Julieta",
autor: "William Shakespeare",
idioma: "Ingles",
estado: "activo",
editorial: {
nombre: "Penguin Classics",
pais: "Reino Unido"
},
categorias: ["Drama", "Romance"],
anio_publicacion: 1597,
descripcion: "Tragedia romántica ambientada en Verona.",
fecha_creacion: ISODate("2026-06-14")
},
{
titulo: "El Señor de los Anillos",
autor: "J.R.R. Tolkien",
idioma: "Ingles",
estado: "activo",
editorial: {
nombre: "Minotauro",
pais: "España"
},
categorias: ["Fantasia", "Aventura"],
anio_publicacion: 1954,
descripcion: "Épica aventura en la Tierra Media.",
fecha_creacion: ISODate("2026-06-14")
},
{
titulo: "Cronica de una muerte anunciada",
autor: "Gabriel Garcia Marquez",
idioma: "Español",
estado: "activo",
editorial: {
nombre: "Norma",
pais: "Colombia"
},
categorias: ["Novela", "Drama"],
anio_publicacion: 1981,
descripcion: "Relato sobre un crimen anunciado por todo un pueblo.",
fecha_creacion: ISODate("2026-06-14")
}
]);

// ==========================================
// Insercción de datos coleccion copias
// ==========================================

db.copias.insertMany([
  // Don Quijote
  {
    libro_id: ObjectId("6a3b042badb9bc5813fbc071"),
    codigo_ejemplar: "CP001",
    estado: "disponible",
    ubicacion: "Estante A1",
    fecha_registro: ISODate("2026-06-14")
  },
  {
    libro_id: ObjectId("6a3b042badb9bc5813fbc071"),
    codigo_ejemplar: "CP002",
    estado: "disponible",
    ubicacion: "Estante A1",
    fecha_registro: ISODate("2026-06-14")
  },

  // Cien años de soledad
  {
    libro_id: ObjectId("6a3b042badb9bc5813fbc072"),
    codigo_ejemplar: "CP003",
    estado: "disponible",
    ubicacion: "Estante A2",
    fecha_registro: ISODate("2026-06-14")
  },
  {
    libro_id: ObjectId("6a3b042badb9bc5813fbc072"),
    codigo_ejemplar: "CP004",
    estado: "disponible",
    ubicacion: "Estante A2",
    fecha_registro: ISODate("2026-06-14")
  },

  // Harry Potter
  {
    libro_id: ObjectId("6a3b042badb9bc5813fbc073"),
    codigo_ejemplar: "CP005",
    estado: "prestado",
    ubicacion: "Estante B1",
    fecha_registro: ISODate("2026-06-14")
  },
  {
    libro_id: ObjectId("6a3b042badb9bc5813fbc073"),
    codigo_ejemplar: "CP006",
    estado: "disponible",
    ubicacion: "Estante B1",
    fecha_registro: ISODate("2026-06-14")
  },

  // El Principito
  {
    libro_id: ObjectId("6a3b042badb9bc5813fbc074"),
    codigo_ejemplar: "CP007",
    estado: "disponible",
    ubicacion: "Estante B2",
    fecha_registro: ISODate("2026-06-14")
  },
  {
    libro_id: ObjectId("6a3b042badb9bc5813fbc074"),
    codigo_ejemplar: "CP008",
    estado: "prestado",
    ubicacion: "Estante B2",
    fecha_registro: ISODate("2026-06-14")
  },

  // La Odisea
  {
    libro_id: ObjectId("6a3b042badb9bc5813fbc075"),
    codigo_ejemplar: "CP009",
    estado: "disponible",
    ubicacion: "Estante C1",
    fecha_registro: ISODate("2026-06-14")
  },
  {
    libro_id: ObjectId("6a3b042badb9bc5813fbc075"),
    codigo_ejemplar: "CP010",
    estado: "reservado",
    ubicacion: "Estante C1",
    fecha_registro: ISODate("2026-06-14")
  },

  // Romeo y Julieta
  {
    libro_id: ObjectId("6a3b042badb9bc5813fbc076"),
    codigo_ejemplar: "CP011",
    estado: "disponible",
    ubicacion: "Estante C2",
    fecha_registro: ISODate("2026-06-14")
  },
  {
    libro_id: ObjectId("6a3b042badb9bc5813fbc076"),
    codigo_ejemplar: "CP012",
    estado: "mantenimiento",
    ubicacion: "Estante C2",
    fecha_registro: ISODate("2026-06-14")
  },

  // Señor de los Anillos
  {
    libro_id: ObjectId("6a3b042badb9bc5813fbc077"),
    codigo_ejemplar: "CP013",
    estado: "prestado",
    ubicacion: "Estante D1",
    fecha_registro: ISODate("2026-06-14")
  },
  {
    libro_id: ObjectId("6a3b042badb9bc5813fbc077"),
    codigo_ejemplar: "CP014",
    estado: "disponible",
    ubicacion: "Estante D1",
    fecha_registro: ISODate("2026-06-14")
  },

  // Crónica de una muerte anunciada
  {
    libro_id: ObjectId("6a3b042badb9bc5813fbc078"),
    codigo_ejemplar: "CP015",
    estado: "disponible",
    ubicacion: "Estante D2",
    fecha_registro: ISODate("2026-06-14")
  },
  {
    libro_id: ObjectId("6a3b042badb9bc5813fbc078"),
    codigo_ejemplar: "CP016",
    estado: "prestado",
    ubicacion: "Estante D2",
    fecha_registro: ISODate("2026-06-14")
  }
]);

// ==========================================
// Insercción de datos coleccion prestamos
// ==========================================

db.prestamos.insertMany([
  // ==========================
  // PRÉSTAMOS ACTIVOS
  // ==========================

  {
    estudiante_id: ObjectId("6a3b012c0a60bac4bffa83dd"),
    copia_id: ObjectId("6a3b06c70f535473be5e430c"),
    fecha_prestamo: ISODate("2026-06-15"),
    fecha_limite: ISODate("2026-06-29"),
    estado: "activo"
  },

  {
    estudiante_id: ObjectId("6a3b012c0a60bac4bffa83de"),
    copia_id: ObjectId("6a3b06c70f535473be5e430e"),
    fecha_prestamo: ISODate("2026-06-16"),
    fecha_limite: ISODate("2026-06-30"),
    estado: "activo"
  },

  {
    estudiante_id: ObjectId("6a3b012c0a60bac4bffa83df"),
    copia_id: ObjectId("6a3b06c70f535473be5e4310"),
    fecha_prestamo: ISODate("2026-06-17"),
    fecha_limite: ISODate("2026-07-01"),
    estado: "activo"
  },

  {
    estudiante_id: ObjectId("6a3b012c0a60bac4bffa83e0"),
    copia_id: ObjectId("6a3b06c70f535473be5e4313"),
    fecha_prestamo: ISODate("2026-06-18"),
    fecha_limite: ISODate("2026-07-02"),
    estado: "activo"
  },

  {
    estudiante_id: ObjectId("6a3b012c0a60bac4bffa83e1"),
    copia_id: ObjectId("6a3b06c70f535473be5e4318"),
    fecha_prestamo: ISODate("2026-06-19"),
    fecha_limite: ISODate("2026-07-03"),
    estado: "activo"
  },

  // ==========================
  // PRÉSTAMOS DEVUELTOS
  // ==========================

  {
    estudiante_id: ObjectId("6a3b012c0a60bac4bffa83e2"),
    copia_id: ObjectId("6a3b06c70f535473be5e430d"),
    fecha_prestamo: ISODate("2026-05-10"),
    fecha_limite: ISODate("2026-05-24"),
    fecha_devolucion: ISODate("2026-05-20"),
    estado: "devuelto"
  },

  {
    estudiante_id: ObjectId("6a3b012c0a60bac4bffa83e3"),
    copia_id: ObjectId("6a3b06c70f535473be5e430f"),
    fecha_prestamo: ISODate("2026-05-11"),
    fecha_limite: ISODate("2026-05-25"),
    fecha_devolucion: ISODate("2026-05-23"),
    estado: "devuelto"
  },

  {
    estudiante_id: ObjectId("6a3b012c0a60bac4bffa83e4"),
    copia_id: ObjectId("6a3b06c70f535473be5e4311"),
    fecha_prestamo: ISODate("2026-05-12"),
    fecha_limite: ISODate("2026-05-26"),
    fecha_devolucion: ISODate("2026-05-24"),
    estado: "devuelto"
  },

  {
    estudiante_id: ObjectId("6a3b012c0a60bac4bffa83e5"),
    copia_id: ObjectId("6a3b06c70f535473be5e4314"),
    fecha_prestamo: ISODate("2026-05-13"),
    fecha_limite: ISODate("2026-05-27"),
    fecha_devolucion: ISODate("2026-05-25"),
    estado: "devuelto"
  },

  // ==========================
  // PRÉSTAMOS VENCIDOS
  // ==========================

  {
    estudiante_id: ObjectId("6a3b012c0a60bac4bffa83e6"),
    copia_id: ObjectId("6a3b06c70f535473be5e4315"),
    fecha_prestamo: ISODate("2026-04-01"),
    fecha_limite: ISODate("2026-04-15"),
    estado: "vencido",

    multa: {
      monto: 5.00,
      motivo: "Retraso en devolución",
      fecha_generacion: ISODate("2026-04-16"),
      estado: "pendiente"
    }
  },

  {
    estudiante_id: ObjectId("6a3b012c0a60bac4bffa83dd"),
    copia_id: ObjectId("6a3b06c70f535473be5e4316"),
    fecha_prestamo: ISODate("2026-04-02"),
    fecha_limite: ISODate("2026-04-16"),
    estado: "vencido",

    multa: {
      monto: 3.50,
      motivo: "Retraso en devolución",
      fecha_generacion: ISODate("2026-04-17"),
      estado: "pendiente"
    }
  },

  {
    estudiante_id: ObjectId("6a3b012c0a60bac4bffa83de"),
    copia_id: ObjectId("6a3b06c70f535473be5e431b"),
    fecha_prestamo: ISODate("2026-04-03"),
    fecha_limite: ISODate("2026-04-17"),
    estado: "vencido",

    multa: {
      monto: 4.00,
      motivo: "Retraso en devolución",
      fecha_generacion: ISODate("2026-04-18"),
      estado: "pagada",
      fecha_pago: ISODate("2026-04-20")
    }
  }
]);

// ==========================================
// Insercción de datos coleccion reservas
// ==========================================

db.reservas.insertMany([

  // ==========================
  // RESERVAS ACTIVAS
  // ==========================

  {
    estudiante_id: ObjectId("6a3b012c0a60bac4bffa83df"), // Carlos
    libro_id: ObjectId("6a3b042badb9bc5813fbc073"), // Harry Potter
    fecha_reserva: ISODate("2026-06-20"),
    estado: "activa",
    fecha_expiracion: ISODate("2026-06-27")
  },

  {
    estudiante_id: ObjectId("6a3b012c0a60bac4bffa83e2"), // Sofia
    libro_id: ObjectId("6a3b042badb9bc5813fbc077"), // Señor de los Anillos
    fecha_reserva: ISODate("2026-06-21"),
    estado: "activa",
    fecha_expiracion: ISODate("2026-06-28")
  },

  {
    estudiante_id: ObjectId("6a3b012c0a60bac4bffa83e4"), // Valeria
    libro_id: ObjectId("6a3b042badb9bc5813fbc072"), // Cien años de soledad
    fecha_reserva: ISODate("2026-06-22"),
    estado: "activa",
    fecha_expiracion: ISODate("2026-06-29")
  },

  // ==========================
  // RESERVA COMPLETADA
  // ==========================

  {
    estudiante_id: ObjectId("6a3b012c0a60bac4bffa83e0"), // Ana
    libro_id: ObjectId("6a3b042badb9bc5813fbc074"), // El Principito
    fecha_reserva: ISODate("2026-05-10"),
    estado: "completada",
    fecha_expiracion: ISODate("2026-05-17")
  },

  // ==========================
  // RESERVA CANCELADA
  // ==========================

  {
    estudiante_id: ObjectId("6a3b012c0a60bac4bffa83e1"), // Luis
    libro_id: ObjectId("6a3b042badb9bc5813fbc075"), // La Odisea
    fecha_reserva: ISODate("2026-05-15"),
    estado: "cancelada",
    fecha_expiracion: ISODate("2026-05-22")
  },

  // ==========================
  // RESERVA EXPIRADA
  // ==========================

  {
    estudiante_id: ObjectId("6a3b012c0a60bac4bffa83e6"), // Fernanda
    libro_id: ObjectId("6a3b042badb9bc5813fbc078"), // Crónica de una muerte anunciada
    fecha_reserva: ISODate("2026-04-01"),
    estado: "expirada",
    fecha_expiracion: ISODate("2026-04-08")
  }

]);


