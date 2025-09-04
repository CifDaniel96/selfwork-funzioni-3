function sceltaNumero(numero) {

    if (numero >= 0 && numero <= 9) {
        console.log(`1 cifra`);
    } else if (numero >= 10 && numero <= 99) {
        console.log(`2 cifre`);
    } else if (numero >= 100 && numero <= 999) {
        console.log(`3 cifre`);
    } else if (numero >= 1000 && numero <= 9999) {
        console.log(`4 cifre`);
    } else {
        console.log(`Numero troppo grande`)
    }
}

sceltaNumero(5);
sceltaNumero(50);
sceltaNumero(500);
sceltaNumero(5000);
sceltaNumero(50000);
