const prompt = require("prompt-sync")({ sigint: true });
let p = Number(prompt("masukkan panjang :"));
let l = Number(prompt("masukkan lebar :"));
let luas = p * l;
let keliling = 2 * (p + l);
console.log("luas persegi panjang adalah : " + luas);
console.log("keliling persegi panjang adalah : " + keliling);