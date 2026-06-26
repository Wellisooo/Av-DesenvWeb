// Importa o model de professor para acessar o banco de dados
const professorModel = require('../models/professorModel');

// Cria o objeto que vai guardar as regras de negócio das rotas
const professorController = {
    // Método para cadastrar um novo professor
    cadastrar: async (req, res) => {
        // Inicia o bloco try para capturar possíveis erros
        try {
            // Chama a função create do model passando os dados recebidos no corpo da requisição
            await professorModel.create(req.body);
            // Retorna status 201 e uma mensagem JSON de sucesso
            return res.status(201).json({ mensagem: 'Professor cadastrado com sucesso' });
        } catch (erro) {
            // Em caso de erro, retorna status 500 e a mensagem de erro
            return res.status(500).json({ erro: 'Erro ao cadastrar professor' });
        }
    },

    // Método para listar todos os professores
    listarTodos: async (req, res) => {
        // Inicia o bloco try
        try {
            // Chama a função getAll do model para buscar os dados
            const professores = await professorModel.getAll();
            // Retorna status 200 e a lista de professores em formato JSON
            return res.status(200).json(professores);
        } catch (erro) {
            // Retorna erro 500 caso haja falha no banco
            return res.status(500).json({ erro: 'Erro ao listar professores' });
        }
    },

    // Método para buscar um professor pelo ID
    buscarPorId: async (req, res) => {
        // Inicia o bloco try
        try {
            // Extrai o ID dos parâmetros da rota
            const id = req.params.id;
            // Chama a função getById do model passando o ID
            const professor = await professorModel.getById(id);
            // Se o professor não existir, retorna erro 404
            if (!professor) {
                // Retorna a mensagem JSON avisando que não foi encontrado
                return res.status(404).json({ mensagem: 'Professor não encontrado' });
            }
            // Retorna status 200 e os dados do professor
            return res.status(200).json(professor);
        } catch (erro) {
            // Retorna erro 500 em caso de falha
            return res.status(500).json({ erro: 'Erro ao buscar professor' });
        }
    },

    // Método para atualizar um professor
    atualizar: async (req, res) => {
        // Inicia o bloco try
        try {
            // Extrai o ID dos parâmetros da rota
            const id = req.params.id;
            // Chama a função update do model passando o ID e os novos dados
            await professorModel.update(id, req.body);
            // Retorna status 200 e mensagem de sucesso em JSON
            return res.status(200).json({ mensagem: 'Professor atualizado com sucesso' });
        } catch (erro) {
            // Retorna erro 500 em caso de falha
            return res.status(500).json({ erro: 'Erro ao atualizar professor' });
        }
    },

    // Método para deletar um professor
    deletar: async (req, res) => {
        // Inicia o bloco try
        try {
            // Extrai o ID dos parâmetros da rota
            const id = req.params.id;
            // Chama a função delete do model passando o ID
            await professorModel.delete(id);
            // Retorna status 200 e mensagem de sucesso
            return res.status(200).json({ mensagem: 'Professor deletado com sucesso' });
        } catch (erro) {
            // Retorna erro 500 em caso de falha
            return res.status(500).json({ erro: 'Erro ao deletar professor' });
        }
    }
};

// Exporta o controller para ser usado nas rotas
module.exports = professorController;