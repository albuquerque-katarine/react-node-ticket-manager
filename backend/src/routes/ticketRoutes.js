const express = require("express");

const router = express.Router();

const ticketController = require("../controllers/ticketController");

// Listar atendimentos
/**
 * @swagger
 * /api/tickets:
 *   get:
 *     summary: Lista todos os atendimentos
 *     tags: [Atendimentos]
 *     responses:
 *       200:
 *         description: Lista de atendimentos
 */
router.get("/", ticketController.getAll);

// Listar atendimento por ID
/**
 * @swagger
 * /api/tickets/{id}:
 *   get:
 *     summary: Busca um atendimento por ID
 *     tags: [Atendimentos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Atendimento encontrado
 *       404:
 *         description: Atendimento não encontrado
 */
router.get("/:id", ticketController.getById);

// Criar atendimento
/**
 * @swagger
 * /api/tickets:
 *   post:
 *     summary: Cria um atendimento
 *     tags: [Atendimentos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *                 example: Sem conexão de rede
 *               description:
 *                 type: string
 *                 example: Falha na conexão
 *               requester:
 *                 type: string
 *                 example: Maria
 *               category:
 *                  type: string
 *                  example: Rede
 *               priority:
 *                  type: string
 *                  example: Média
 *     responses:
 *       201:
 *         description: Atendimento cadastrado
 *       400:
 *         description: Dados inválidos
 */
router.post("/", ticketController.create);

// Atualizar atendimento
/**
 * @swagger
 * /api/tickets/{id}:
 *   put:
 *     summary: Atualiza um atendimento
 *     tags: [Atendimentos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *                 example: Sem conexão de rede
 *               description:
 *                 type: string
 *                 example: Falha na conexão
 *               requester:
 *                 type: string
 *                 example: Maria
 *               category:
 *                  type: string
 *                  example: Rede
 *               priority:
 *                  type: string
 *                  example: Média
 *     responses:
 *       200:
 *         description: Atendimento atualizado
 *       404:
 *         description: Atendimento não encontrado
 */
router.put("/:id", ticketController.update);

// Atualizar status
/**
 * @swagger
 * /api/tickets/{id}/status:
 *   patch:
 *     summary: Atualiza o status do atendimento
 *     tags: [Atendimentos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: ['ABERTO', 'EM_ANDAMENTO', 'AGUARDANDO', 'CONCLUIDO']
 *                 example: EM_ANDAMENTO
 *     responses:
 *       200:
 *         description: Status atualizado
 *       400:
 *         description: Status inválido
 *       404:
 *         description: Atendimento não encontrado
 */
router.patch("/:id/status", ticketController.updateStatus);

// Remover atendimento
/**
 * @swagger
 * /api/tickets/{id}:
 *   delete:
 *     summary: Remove um atendimento
 *     tags: [Atendimentos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Atendiemnto excluído
 *       404:
 *         description: Atendimento não encontrado
 */
router.delete("/:id", ticketController.remove);

module.exports = router;