function checarIntervalo(a, b, c) {
    const estaEntre = n => n >= 50 && n <= 99;
    if (estaEntre(a) && estaEntre(b) && estaEntre(c)) {
        console.log("todos o numeros estao entre 50 e 99.")
    } else {
        console.log("Error: algum numero esta fora do intervalo.")
    }
}
checarIntervalo(40, 55, 70)
checarIntervalo(30, 55, 80)
