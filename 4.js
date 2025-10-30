const prompt=require('prompt-sync')();

const ventas = [
{ id: 1, idarticulo: 101, cantidad: 2, fecha: '2024-08-01' },
{ id: 2, idarticulo: 102, cantidad: 1, fecha: '2024-08-01' },
{ id: 3, idarticulo: 103, cantidad: 3, fecha: '2024-08-02' },
{ id: 4, idarticulo: 101, cantidad: 4, fecha: '2024-08-02' },
{ id: 5, idarticulo: 101, cantidad: 1, fecha: '2024-08-03' },
{ id: 6, idarticulo: 104, cantidad: 1, fecha: '2024-08-03' },
{ id: 7, idarticulo: 102, cantidad: 7, fecha: '2024-08-04' },
{ id: 8, idarticulo: 101, cantidad: 1, fecha: '2024-08-04' },
{ id: 9, idarticulo: 102, cantidad: 1, fecha: '2024-08-05' },
{ id: 10, idarticulo: 103, cantidad: 2, fecha: '2024-08-05' }
];

const articulos = [
{ idarticulo: 101, nombre: 'Articulo A' },
{ idarticulo: 102, nombre: 'Articulo B' },
{ idarticulo: 103, nombre: 'Articulo C' },
{ idarticulo: 104, nombre: 'Articulo D' }
];


const obtenerTotalesPorArticulo = () =>
new Promise((resolve) => {
    setTimeout(() => {
const mapa = new Map();
for (const v of ventas) {
        mapa.set(v.idarticulo, (mapa.get(v.idarticulo) || 0) + v.cantidad);
}

resolve([...mapa.entries()].map(([idarticulo, total]) => ({ idarticulo, total })));
    }, 300);
});

const buscarArticuloPorId = (idarticulo) =>
new Promise((resolve, reject) => {
    setTimeout(() => {
const art = articulos.find(a => a.idarticulo === idarticulo);
if (!art) reject(`No existe artículo con id ${idarticulo}`);
else resolve(art);
    }, 200);
});


function listarArticulosConMasDe3Ventas() {
return obtenerTotalesPorArticulo()
    .then(totales =>
totales.filter(t => t.total > 3)
    )
    .then(filtrados =>

    Promise.all(
        filtrados.map(async ({ idarticulo, total }) => {
        const { nombre } = await buscarArticuloPorId(idarticulo);
        return { idarticulo, nombre, total };
        })
    )
    );
}


listarArticulosConMasDe3Ventas()
.then(resultados => {
    if (resultados.length === 0) {
console.log("No hay artículos con más de 3 ventas.");
return;
    }
    resultados.forEach(({ idarticulo, nombre, total }) => {
console.log(`${nombre} (id=${idarticulo}) tuvo ${total} ventas`);
    });
})
.catch(err => console.log("Error:", err))
.finally(() => console.log("Consulta finalizada."));
