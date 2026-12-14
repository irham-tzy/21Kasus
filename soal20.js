const prompt = require("prompt-sync")({ sigint: true });
let huruf = prompt("Masukkan sebuah huruf: ");
if (huruf.length !== 1 || huruf < "a" || huruf > "z") {
    console.log("bukan termasuk huruf.");
} else if ("aiueou".includes(huruf)) {
    console.log("huruf vokal.");
}
else {
    console.log("huruf konsonan.");
}