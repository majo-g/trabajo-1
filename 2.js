const prompt=require('prompt-sync')();

function prepararDesayuno(callback) {
  console.log("Preparando panqueques...");
  setTimeout(() => {
    callback("Panqueques listos para servir.");
  }, 3000);
}

function servirJugo(callback) {
  console.log("Sirviendo jugo de naranja...");
  setTimeout(() => {
    callback("Jugo servido.");
  }, 1000);
}

prepararDesayuno((msgPanqueques) => {
  console.log(msgPanqueques);
  servirJugo((msgJugo) => console.log(msgJugo));
});

