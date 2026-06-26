// Importa a conexão com o banco de dados
const conexao = require('../database/conexao');

// Cria o objeto que vai guardar as funções de comunicação com a tabela professores
const professorModel = {
    // Função assíncrona para cadastrar um professor (CREATE)
    create: async (professor) => {
        // Cria a query de inserção SQL
        const sql = 'INSERT INTO professores (nome, disciplina, email, salario) VALUES (?, ?, ?, ?)';
        // Executa a query passando os valores do professor
        const [resultado] = await conexao.execute(sql, [professor.nome, professor.disciplina, professor.email, professor.salario]);
        // Retorna o resultado da operação
        return resultado;
    },

    // Função assíncrona para buscar todos os professores (READ)
    getAll: async () => {
        // Cria a query de seleção SQL
        const sql = 'SELECT * FROM professores';
        // Executa a query e extrai as linhas resultantes
        const [rows] = await conexao.execute(sql);
        // Retorna as linhas encontradas
        return rows;
    },

    // Função assíncrona para buscar um professor específico por ID (READ)
    getById: async (id) => {
        // Cria a query de seleção filtrando pelo ID
        const sql = 'SELECT * FROM professores WHERE id = ?';
        // Executa a query passando o ID como parâmetro
        const [rows] = await conexao.execute(sql, [id]);
        // Retorna apenas a primeira linha (o professor encontrado)
        return rows[0];
    },

    // Função assíncrona para atualizar um professor (UPDATE)
    update: async (id, professor) => {
        // Cria a query de atualização SQL
        const sql = 'UPDATE professores SET nome = ?, disciplina = ?, email = ?, salario = ? WHERE id = ?';
        // Executa a query com os novos dados e o ID do professor
        const [resultado] = await conexao.execute(sql, [professor.nome, professor.disciplina, professor.email, professor.salario, id]);
        // Retorna o resultado da operação
        return resultado;
    },

    // Função assíncrona para deletar um professor (DELETE)
    delete: async (id) => {
        // Cria a query de deleção SQL
        const sql = 'DELETE FROM professores WHERE id = ?';
        // Executa a query filtrando pelo ID
        const [resultado] = await conexao.execute(sql, [id]);
        // Retorna o resultado da operação
        return resultado;
    }
};

// Exporta o model para ser utilizado no controller
module.exports = professorModel;