function contemPalavra(frase, palavra) {
    return frase.toLowerCase().includes(palavra.toLowerCase());
}

console.log(contemPalavra("java é muito legal", "java"))