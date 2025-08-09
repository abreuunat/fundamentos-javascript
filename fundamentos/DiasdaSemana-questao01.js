const agora  = new Date();
const diasSemana= ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sabado"];
const diaSemana = diasSemana[agora.getDay()];
const horas = agora.getDateHours().toString().padStar(2, '0');
const minutos = agora.getMinutes().toString().padStart(2, '0');
const segundos = agora.getSeconds().toString().padStart(2, '0');

console.log('Hoje é: {dia da semana}');
console.log('A hora atual é: {horas}:{minutos}:{segundos}');
