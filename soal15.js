const prompt = require("prompt-sync")({ sigint: true });
let code = parseInt(prompt("Masukkan kode: "));
if (code === 78821) {
    console.log("You are authenticated");
} else {
    console.log("You have no access");
}