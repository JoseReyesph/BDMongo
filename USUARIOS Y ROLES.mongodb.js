// ==========================================
// BASE DE DATOS
// ==========================================

use("sistema_biblioteca");
db.getUsers();

// ==========================================
// USUARIOS Y PERMISOS
// ==========================================

// USUARIO ADMIN: Tiene control total de la base.

db.createUser({
  user: "adminBiblioteca",
  pwd: "Admin123",
  roles: [
    {
      role: "dbOwner",
      db: "sistema_biblioteca"
    }
  ]
});

// USUARIO GESTION: Puede insertar, modificar y consultar.

db.createUser({
  user: "gestionBiblioteca",
  pwd: "Gestion123",
  roles: [
    {
      role: "readWrite",
      db: "sistema_biblioteca"
    }
  ]
});

// USUARIO DE CONSULTA: Solo puede leer.

db.createUser({
  user: "consultaBiblioteca",
  pwd: "Consulta123",
  roles: [
    {
      role: "read",
      db: "sistema_biblioteca"
    }
  ]
});