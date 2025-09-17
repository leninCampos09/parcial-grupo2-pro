// 1. Sistema de Información Personal. María García, gerente de recursos humanos,
// necesita crear fichas digitales para nuevos empleados. Cada ficha debe contener
// información personal y calcular algunos datos automáticamente.
// Cree un objeto empleado con las siguientes propiedades:
// • Nombre completo
// • edad
// • salario
// • activo
// • fechaIngreso
// • Habilidades. Ejemplo: [Excel, Power PI, Analisis]
// Manipule el objeto:
// • Agregue la propiedad departamento con valor "Contabilidad"
// • Modifique el salario aumentándolo en 15%
// • Elimine la propiedad activo
// Genere las siguientes salidas usando template literals:
// === FICHA DE EMPLEADO ===
// Nombre: ANA LUCÍA RODRÍGUEZ
// Edad: 28 años Salario: $1,380.58
// Departamento: contabilidad
// Año de ingreso: 2025
// Habilidades (3): Excel, Contabilidad, Análisis
// Crear el objeto empleado

// === 1. Crear el objeto empleado ===
console.log("➡️ Creando objeto empleado...");

const empleado = {
  nombreCompleto: "ANA LUCÍA RODRÍGUEZ",
  edad: 28,
  salario: 1200.5,
  activo: true,
  fechaIngreso: "10/03/2025",
  habilidades: ["Excel", "Contabilidad", "Análisis"]
};

console.log("✅ Objeto empleado creado:", empleado);

// === 2. Agregar la propiedad departamento ===
console.log("\n➡️ Agregando propiedad 'departamento'...");
empleado.departamento = "Contabilidad";
console.log("✅ Propiedad 'departamento' agregada:", empleado.departamento);

// === 3. Aumentar el salario en 15% ===
console.log("\n➡️ Aumentando salario en un 15%...");
empleado.salario = Number((empleado.salario * 1.15).toFixed(2));
console.log("✅ Nuevo salario:", `$${empleado.salario}`);

// === 4. Eliminar la propiedad 'activo' ===
console.log("\n➡️ Eliminando propiedad 'activo'...");
delete empleado.activo;
console.log("✅ Propiedad 'activo' eliminada.");

// === 5. Mostrar objeto modificado ===
console.log("\n📝 Objeto empleado actualizado:");
console.log(empleado);

// === 6. Generar ficha del empleado ===
console.log("\n🧾 Generando ficha del empleado...");

const ficha = `
=== FICHA DE EMPLEADO ===
Nombre: ${empleado.nombreCompleto}
Edad: ${empleado.edad} años
Salario: $${empleado.salario.toFixed(2)}
Departamento: ${empleado.departamento.toLowerCase()}
Año de ingreso: ${empleado.fechaIngreso.split("/")[2]}
Habilidades (${empleado.habilidades.length}): ${empleado.habilidades.join(", ")}
`;

console.log(ficha);
