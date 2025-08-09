function contemPalavra(frase, palavra) {
    return frase.toLowerCase().includes(palavra.toLowerCase());
}

console.log(contemPalavra("frase e álavra"))