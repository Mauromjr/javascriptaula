let nomea = prompt("Digite o nome do aluno:");
const nota1 = parseFloat(prompt("Digite a primeira nota:"))
const nota2 = parseFloat(prompt("Digite a segunda nota:"))
const media = (nota1 + nota2) / 2
let rec = false
let apr = false
let notarec;
if (media >= 7) {
    alert("Aprovado")
    apr = true
} else if (media >= 5 && media < 7) {
    alert("Recuperação")
    rec = true
    const notarec = parseFloat(prompt("Digite a nota da recuperação: "))
    if (notarec < 5) {
        alert("Reprovado")
    } else {
        alert("Aprovado")
        apr = true
    }
} else {
    alert("Reprovado")
}

console.log("Nome do aluno: " + nomea)
console.log("Nota1: " + nota1)
console.log("Nota2: " + nota2)
console.log("Media: " + media)
if (rec == true) {
console.log("Nota recuperação: " + notarec)
}

if (apr == true) {
    console.log("Aprovado")
} else {
    console.log("Reprovado")
}
