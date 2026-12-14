const prompt = require("prompt-sync")({ sigint: true });
let HargaBarang = parseInt(prompt("harga barang: "));
if (HargaBarang >= 200000) {
    let diskon = HargaBarang - (HargaBarang * 0.075);
    console.log("Harga Barang setelah diskon: " + diskon);
}
else {
    console.log("Total Harga Barang: " + HargaBarang);
}