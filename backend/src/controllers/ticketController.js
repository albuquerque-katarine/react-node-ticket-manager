const ticketsService = require("../services/ticketService");

// Listar atendimentos
async function getAll(req, res, next) {
    try {
        const tickets = await ticketsService.findAll();        
        return res.status(200).json(tickets);

    } catch (error) {
        
        next(error);
    }
}

// Listar atendementos por ID
async function getById(req, res, next) {
    try {
        const { id } = req.params;
        const ticket = await ticketsService.findById(id);

        if(!ticket) {
            return res.status(404).json({
                mensagem: "Ticket não encontrado."
            });
        }

        return res.status(200).json(ticket);

    } catch (error) {
        
        next(error);
    }
}

// Criar atendimento
async function create(req, res, next) {
    try {
        const { title, description, requester, category, priority } = req.body;

        if(!title || !title.trim()) {
            return res.status(400).json({
                mensagem: "O título é obrigatório."
            });
        }

        const ticketDescription = description ? description.trim() : null;

        if(!requester || !requester.trim()) {
            return res.status(400).json({
                mensagem: "O nome do solicitante é obrigatório."
            });
        }

        if(!category || !category.trim()) {
            return res.status(400).json({
                mensagem: "A categoria é obrigatória."
            });
        }

        if(!priority || !priority.trim()) {
            return res.status(400).json({
                mensagem: "A prioridade é obrigatória."
            });
        }

        const ticket = await ticketsService.create(title.trim(),ticketDescription,requester.trim(),category.trim(),priority.trim());

        return res.status(201).json(ticket);

    } catch (error) {
        
        next(error);
    }
}

// Atualizar atendimento
async function update(req, res, next) {
    try {
        const { id } = req.params;
        const { title, description, requester, category, priority, status } = req.body;

        if(!title || !title.trim()) {
            return res.status(400).json({
                mensagem: "O título é obrigatório."
            });
        }

        const ticketDescription = description ? description.trim() : null;

        if(!requester || !requester.trim()) {
            return res.status(400).json({
                mensagem: "O nome do solicitante é obrigatório."
            });
        }

        if(!category || !category.trim()) {
            return res.status(400).json({
                mensagem: "A categoria é obrigatória."
            });
        }

        if(!priority || !priority.trim()) {
            return res.status(400).json({
                mensagem: "A prioridade é obrigatória."
            });
        }

        const validStatus = ['ABERTO', 'EM_ANDAMENTO', 'AGUARDANDO', 'CONCLUIDO'];

        if(!validStatus.includes(status)) {
            return res.status(400).json({
                mensagem: "Status inválido."
            });
        }

        const existingTicket = await ticketsService.findById(id);

        if(!existingTicket) {
            return res.status(404).json({
                mensagem: "Ticket não encontrado"
            });
        }

        const ticket = await ticketsService.update(id, title.trim(),ticketDescription,requester.trim(),category.trim(),priority.trim(), status);

        return res.status(200).json(ticket);

    } catch (error) {

        next(error);
    }
}

// Atualizar status
async function updateStatus(req, res, next) {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const validStatus = ['ABERTO', 'EM_ANDAMENTO', 'AGUARDANDO', 'CONCLUIDO'];

        if(!validStatus.includes(status)) {
            return res.status(400).json({
                mensagem: "Status inválido."
            });
        }

        const existingTicket = await ticketsService.findById(id);
        
        if(!existingTicket) {
            return res.status(404).json({
                mensagem: "Ticket não encontrado"
            });
        }

        const ticket = await ticketsService.updateStatus(id, status);

        return res.status(200).json(ticket);

    } catch (error) {

        next(error);
    }
}

// Remover atendimento
async function remove(req, res, next) {
    try {
        const { id } = req.params;
        const deleted = await ticketsService.remove(id);

        if(!deleted) {
            return res.status(404).json({
                mensagem: "Ticket não encontrado."
            });
        }

        return res.status(200).json({
            mensagem: "Ticket excluído com sucesso!"
        });

    } catch (error) {

        next(error);   
    }
}

module.exports = {
    getAll,
    getById,
    create,
    update,
    updateStatus,
    remove
}