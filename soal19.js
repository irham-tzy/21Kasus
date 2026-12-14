const prompt = require("prompt-sync")({ sigint: true });
let x = parseInt(prompt("Masukkan angka x: "));
let y = parseInt(prompt("Masukkan angka y: "));
let z = parseInt(prompt("Masukkan angka z: "));

let max = x;
if (y > max) {
    max = y;
}
if (z > max) {
    max = z;
}
console.log("Angka terbesar adalah: " + max);