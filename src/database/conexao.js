// Importa o módulo mysql2 com suporte a promises (para usar async/await)
const mysql = require('mysql2/promise');

// Cria um pool de conexões com o banco de dados
const conexao = mysql.createPool({
    // Define o host local do banco
    host: 'localhost',
    // Define o usuário padrão do MySQL
    user: 'root',
    // Define a senha (deixe em branco se o seu MySQL local não tiver senha, ou preencha)
    password: '',
    // Define o nome do banco de dados criado
    database: 'escola'
});

// Exporta a conexão para ser usada nos models
module.exports = conexao;