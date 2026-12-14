const prompt = require("prompt-sync")({ sigint: true });
let X_RPL_1 = Number (prompt("masukkan nilai X RPL 1 :"));
let X_RPL_2 = Number (prompt("masukkan nilai X RPL 2 :"));
let X_TKJ_1 = Number (prompt("masukkan nilai X RPL 3 :"));
let X_TKJ_2 = Number (prompt("masukkan nilai X RPL 4 :"));
let jumlah_siswa = X_RPL_1 + X_RPL_2 + X_TKJ_1 + X_TKJ_2;
console.log("jumlah siswa di kelas X RPL 1 dan X RPL 2 : " + (X_RPL_1 + X_RPL_2));
console.log("jumlah siswa di kelas X TKJ 1 dan X TKJ 2 : " + (X_TKJ_1 + X_TKJ_2));
console.log("jumlah siswa di semua kelas : " + jumlah_siswa);
