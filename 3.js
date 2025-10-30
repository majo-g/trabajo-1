const prompt=require('prompt-sync')();
function descargarArchivo(nombreArchivo, callbackExito, callbackError) {
if (!nombreArchivo) {
    return setTimeout(() => callbackError("Error: nombre de archivo inválido."), 100);
}
console.log(`Descargando ${nombreArchivo}...`);
setTimeout(() => {

    callbackExito(`Archivo ${nombreArchivo} descargado.`);
}, 4000);
}

function procesarArchivo(mensaje, callback) {
console.log("Procesando archivo...");
setTimeout(() => {
    callback("Archivo procesado exitosamente.");
}, 2000);
}

function finalizarProceso(mensaje) {
console.log(mensaje);
}

descargarArchivo(
"documento.pdf",
function (mensajeDescarga) {
    console.log(mensajeDescarga);
    procesarArchivo(mensajeDescarga, function (mensajeProcesado) {
console.log(mensajeProcesado);
finalizarProceso("Todo el proceso ha finalizado con éxito.");
    });
},
function (errorDescarga) {
    console.log(errorDescarga);
}
);

function enviarCorreoConfirmacion(mensaje, callback) {
console.log("Enviando correo de confirmación...");
setTimeout(() => {
    callback("Correo de confirmación enviado.");
}, 1500);
}

descargarArchivo(
"reporte.zip",
(msgDescarga) => {
    console.log(msgDescarga);
    procesarArchivo(msgDescarga, (msgProcesado) => {
console.log(msgProcesado);
enviarCorreoConfirmacion(msgProcesado, (msgCorreo) => {
        console.log(msgCorreo);
        finalizarProceso("Todo el proceso ha finalizado con éxito.");
});
});
},
(err) => console.log(err)
);