const prompt = require("prompt-sync")({ sigint: true });
let nilai = parseInt(prompt("Masukkan nilai: "));
if (nilai >= 100) {
    console.log("Nilai Kamu Sempurna!");
} else {
    console.log("Nilai Kamu Belum Sempurna!");
}