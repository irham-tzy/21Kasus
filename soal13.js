const prompt = require("prompt-sync")({ sigint: true });
let hargamakanan = parseInt(prompt("Masukkan harga makanan: "));
let pajak = 0.10; // 10%
let fee = 0.05; // 5%
let totalhargamakanan = hargamakanan + (hargamakanan * pajak) + (hargamakanan * fee);
console.log("Total harga makanan: " + totalhargamakanan);