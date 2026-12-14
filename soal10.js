const prompt = require("prompt-sync")({ sigint: true });
let judul_buku = prompt("masukkan judul buku :");
let penerbit = prompt("masukkan penerbit :");
let jumlah_buku = Number(prompt("masukkan jumlah buku :"));
let tanggal_pembelian = Date (prompt("masukkan tanggal pembelian :"));
console.log("judul buku : " + judul_buku);
console.log("penerbit : " + penerbit);
console.log("jumlah buku : " + jumlah_buku);
console.log("tanggal pembelian : " + tanggal_pembelian);