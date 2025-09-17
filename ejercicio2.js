// 2. Un técnico en informática necesita llevar un registro digital de las computadoras que
// administra en la empresa. Para ello, se requiere crear un objeto en Node.js que
// represente una computadora con sus características técnicas.
// Crea un objeto llamado computadora con las siguientes propiedades:
// • marca
// • modelo
// • especificaciones: un objeto anidado con las propiedades:
// • procesador
// • ram
// • almacenamiento
// o Modifica el valor de la propiedad ram a "16GB".
// o Agrega dentro de especificaciones una nueva propiedad llamada
// sistemaOperativo con el valor "Windows 11".
// o Elimina la propiedad almacenamiento del objeto especificaciones.
// o Muestra en consola la información de la computadora en un formato legible
// utilizando template literals.

// Paso 1: Crear el objeto computadora
const computadora = {
	marca: "HP",
	modelo: "EliteBook 840",
	especificaciones: {
		procesador: "Intel Core i7",
		ram: "8GB",
		almacenamiento: "512GB SSD"
	}
};

console.log("➡️ Objeto computadora creado:", computadora);

// Paso 2: Modificar la propiedad ram a "16GB"
computadora.especificaciones.ram = "16GB";
console.log("✅ RAM actualizada:", computadora.especificaciones.ram);

// Paso 3: Agregar sistemaOperativo
computadora.especificaciones.sistemaOperativo = "Windows 11";
console.log("✅ Sistema operativo agregado:", computadora.especificaciones.sistemaOperativo);

// Paso 4: Eliminar almacenamiento
delete computadora.especificaciones.almacenamiento;
console.log("✅ Almacenamiento eliminado.");

// Paso 5: Mostrar el objeto actualizado
console.log("\n📝 Objeto computadora actualizado:");
console.log(computadora);

// Paso 6: Mostrar información legible con template literals
const info = `\n=== INFORMACIÓN DE LA COMPUTADORA ===\nMarca: ${computadora.marca}\nModelo: ${computadora.modelo}\nProcesador: ${computadora.especificaciones.procesador}\nRAM: ${computadora.especificaciones.ram}\nSistema Operativo: ${computadora.especificaciones.sistemaOperativo}`;

console.log(info);
