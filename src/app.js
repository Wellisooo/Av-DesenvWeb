// Importa o framework express
const express = require('express');
// Importa as rotas de professores criadas
const professorRoutes = require('./routes/professorRoutes');

// Instancia a aplicação express
const app = express();

// Configura o express para entender requisições no formato JSON
app.use(express.json());
// Adiciona as rotas de professores à aplicação
app.use(professorRoutes);

// Exporta a configuração da aplicação para o server.js
module.exports = app;