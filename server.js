// Importa a aplicação configurada do arquivo app.js
const app = require('./src/app');

// Define a porta em que o servidor vai rodar
const PORTA = 3000;

// Inicia o servidor escutando na porta definida
app.listen(PORTA, () => {
    // Imprime no console uma mensagem avisando que o servidor está rodando
    console.log(`Servidor rodando na porta ${PORTA}`);
});