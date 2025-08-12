

// 1.


function tiempoAleatorio(minSeg, maxSeg) {
    return (Math.random() * (maxSeg - minSeg) + minSeg) * 1000;
}

function probabilidadDeFallo(porcentaje) {
    return Math.random() < porcentaje;
}

function prepararCafe() {
    return new Promise((resolve, reject) => {
        const tiempo = tiempoAleatorio(1, 3);
        setTimeout(() => {
            const segundos = (tiempo / 1000).toFixed(1);
            if (probabilidadDeFallo(0.2)) {
                reject(`No se pudo preparar el café: falta café.`);
            } else {
                resolve(`Café listo en ${segundos} segundos.`);
            }
        }, tiempo);
    });
}

function tostarPan() {
    return new Promise((resolve, reject) => {
        const tiempo = tiempoAleatorio(2, 4);
        setTimeout(() => {
            const segundos = (tiempo / 1000).toFixed(1);
            if (probabilidadDeFallo(0.2)) {
                reject(`No se pudo tostar el pan: no hay pan disponible.`);
            } else {
                resolve(`Pan tostado listo en ${segundos} segundos.`);
            }
        }, tiempo);
    });
}

function exprimirJugo() {
    return new Promise((resolve, reject) => {
        const tiempo = tiempoAleatorio(1, 2);
        setTimeout(() => {
            const segundos = (tiempo / 1000).toFixed(1);
            if (probabilidadDeFallo(0.2)) {
                reject(`No se pudo exprimir el jugo: no hay naranjas.`);
            } else {
                resolve(`Jugo listo en ${segundos} segundos.`);
            }
        }, tiempo);
    });
}

// 4. 

function resumenPedido(resultados) {
    console.log("-- Resumen del pedido: --");
    resultados.forEach(({ item, exito }) => {
        if (exito) {
            console.log(`✅ ${item}`);
        } else {
            console.log(`❌ ${item}`);
        }
    });
};

function resumenPedidoAsync(resultados) {
    console.log("-- Resumen del pedido async: --");
    resultados.forEach(({ item, exito }) => {
        if (exito) {
            console.log(`✅ ${item}`);
        } else {
            console.log(`❌ ${item}`);
        }
    });
};

// 2.

function realizarPedido() {
    console.log("Iniciando pedido...");

    let resultados = [];

    prepararCafe()
        .then((resultadoCafe) => {
            console.log(resultadoCafe);
            resultados.push({ item: "Café", exito: true });
        })
        .catch((error) => {
            console.error(error);
            resultados.push({ item: "Café", exito: false });
        })
        .then(() => {
            return tostarPan()
                .then((resultadoPan) => {
                    console.log(resultadoPan);
                    resultados.push({ item: "Pan tostado", exito: true });
                })
                .catch((error) => {
                    console.error(error);
                    resultados.push({ item: "Pan tostado", exito: false });
                });
        })
        .then(() => {
            return exprimirJugo()
                .then((resultadoJugo) => {
                    console.log(resultadoJugo);
                    resultados.push({ item: "Jugo", exito: true });
                })
                .catch((error) => {
                    console.error(error);
                    resultados.push({ item: "Jugo", exito: false });
                });
        })
        .then(() => {
            console.log("🍽 Pedido finalizado!");
            resumenPedido(resultados);
        });
}

realizarPedido();


async function realizarPedidoAsync() {
    console.log("Iniciando pedido async...");

    let resultados = [];

    try {
        const cafe = await prepararCafe();
        console.log(cafe);
        resultados.push({ item: "Café", exito: true });
    } catch (error) {
        console.error(error);
        resultados.push({ item: "Café", exito: false });
    }

    try {
        const pan = await tostarPan();
        console.log(pan);
        resultados.push({ item: "Pan tostado", exito: true });
    } catch (error) {
        console.error(error);
        resultados.push({ item: "Pan tostado", exito: false });
    }

    try {
        const jugo = await exprimirJugo();
        console.log(jugo);
        resultados.push({ item: "Jugo", exito: true });
    } catch (error) {
        console.error(error);
        resultados.push({ item: "Jugo", exito: false });
    }

    console.log("🍽 Pedido async finalizado!");
    resumenPedidoAsync(resultados);
}

realizarPedidoAsync();

// 5 Bonus.

function resumenPedidoParalelo(resultados) {
    console.log("-- Resumen del pedido paralelo: --");
    resultados.forEach(({ item, exito }) => {
        if (exito) {
            console.log(`✅ ${item}`);
        } else {
            console.log(`❌ ${item}`);
        }
    });
};

async function realizarPedidoParalelo() {
    console.log("Iniciando pedido en paralelo...");

    const pedidos = [
        prepararCafe().then(msg => ({ item: "Café", exito: true, mensaje: msg }))
                      .catch(err => ({ item: "Café", exito: false, mensaje: err })),
        tostarPan().then(msg => ({ item: "Pan tostado", exito: true, mensaje: msg }))
                   .catch(err => ({ item: "Pan tostado", exito: false, mensaje: err })),
        exprimirJugo().then(msg => ({ item: "Jugo", exito: true, mensaje: msg }))
                      .catch(err => ({ item: "Jugo", exito: false, mensaje: err }))
    ];

    const resultados = await Promise.allSettled(pedidos);

    resultados.forEach(({ value }) => {
        if (value.exito) {
            console.log(value.mensaje);
        } else {
            console.error(value.mensaje);
        }
    });

    resumenPedidoParalelo(resultados.map(r => r.value));
}

realizarPedidoParalelo();