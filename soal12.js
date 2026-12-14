const prompt = require("prompt-sync")({ sigint: true });
let r = Number(prompt('jari-jari : '))
let luas =  4/3 * Math.PI * Math.pow(r, 3)
let volume = 4 * Math.PI * Math.pow(r, 2)
console.log(`Luas     : ${luas} cm2
    Volume   : ${volume} cm3`)