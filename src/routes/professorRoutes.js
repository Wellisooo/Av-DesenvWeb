// Importa o framework express
const express = require('express');
// Importa o controller com as funções dos professores
const professorController = require('../controllers/professorController');

// Cria o roteador do express
const router = express.Router();

// Define a rota POST para cadastrar professor
router.post('/professores', professorController.cadastrar);
// Define a rota GET para listar todos os professores
router.get('/professores', professorController.listarTodos);
// Define a rota GET para buscar professor por ID
router.get('/professores/:id', professorController.buscarPorId);
// Define a rota PUT para atualizar professor por ID
router.put('/professores/:id', professorController.atualizar);
// Define a rota DELETE para deletar professor por ID
router.delete('/professores/:id', professorController.deletar);

// Exporta as rotas para serem usadas no app.js
module.exports = router;