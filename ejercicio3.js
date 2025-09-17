// 3. Un agente de tránsito necesita registrar la información de los vehículos asegurados
// en su sistema digital. Para ello, solicita la creación de un objeto en Node.js que
// almacene tanto los datos del vehículo como los de su seguro.
// Declara un objeto llamado vehiculo con las siguientes propiedades:
// • marca
// • año
// • seguro: un objeto anidado con las propiedades:
// o compania
// o numeroPoliza
// o vigente
// • Cambia el valor de la propiedad compañia dentro de seguro por otro nombre de
// aseguradora.
// • Agrega una nueva propiedad dentro de seguro llamada fechaVencimiento con una
// fecha de expiración (ejemplo: "2026-05-10").
// • Elimina la propiedad vigente del objeto seguro.
// • Muestra en consola la información del vehículo y los datos del seguro en un formato
// legible utilizando template literal.

// Paso 1: Crear el objeto vehiculo
const vehiculo = {
	marca: "Toyota",
	año: 2022,
	seguro: {
		compania: "Mapfre",
		numeroPoliza: "A123456789",
		vigente: true
	}
};

console.log("➡️ Objeto vehiculo creado:", vehiculo);

// Paso 2: Cambiar el nombre de la compañía aseguradora
vehiculo.seguro.compania = "Sura";
console.log("✅ Compañía aseguradora actualizada:", vehiculo.seguro.compania);

// Paso 3: Agregar fechaVencimiento
vehiculo.seguro.fechaVencimiento = "2026-05-10";
console.log("✅ Fecha de vencimiento agregada:", vehiculo.seguro.fechaVencimiento);

// Paso 4: Eliminar la propiedad vigente
delete vehiculo.seguro.vigente;
console.log("✅ Propiedad 'vigente' eliminada.");

// Paso 5: Mostrar el objeto actualizado
console.log("\n📝 Objeto vehiculo actualizado:");
console.log(vehiculo);

// Paso 6: Mostrar información legible con template literals
const info = `\n=== INFORMACIÓN DEL VEHÍCULO ASEGURADO ===\nMarca: ${vehiculo.marca}\nAño: ${vehiculo.año}\n--- Seguro ---\nCompañía: ${vehiculo.seguro.compania}\nNúmero de Póliza: ${vehiculo.seguro.numeroPoliza}\nFecha de Vencimiento: ${vehiculo.seguro.fechaVencimiento}`;

console.log(info);