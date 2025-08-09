function modificarFrase(frase) {
    return frase.split(" ").map(palavra => {
        if (palavra.length < 5 ) {
            return palavra.toUpperCase();
        } else if (palavra.length < 5 ) {
    } else {
        return palavra;
    }
    }).join(" ");
}

console.log(modificarFrase("E o caba vai endoidar?"))
