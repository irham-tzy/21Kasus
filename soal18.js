const prompt = require("prompt-sync")({ sigint: true });
let input = prompt("masukan angka : ")

if (input % 7)
    console.log('Anda belum beruntung')
else
    console.log('kelipatan 7')