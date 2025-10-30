const prompt=require('prompt-sync')();

function saludarDespuesDe(nombre, callback, ms = 2000) {

  setTimeout(() => callback(nombre), ms);
}

function mostrarSaludo(nombre) {
  console.log(`👋 ¡Hola, ${nombre}! ¿Cómo estás?`);
}

saludarDespuesDe("Ana", mostrarSaludo);              
saludarDespuesDe("Luis", mostrarSaludo, 3500);          