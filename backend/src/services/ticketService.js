const db = require("../config/database");

// Listar atendimentos
async function findAll() {
    const [rows] = await db.query("SELECT * FROM tickets ORDER BY created_at DESC");
    return rows;
}

// Listar atendimento por ID
async function findById(id) {
    const [rows] = await db.query("SELECT * FROM tickets WHERE id = ?", [id]);
    return rows[0];
}

// Criar atendimento
async function create(title, description, requester, category, priority) {
    const [result] = await db.query("INSERT INTO tickets (title, description, requester, category, priority) VALUES (?, ?, ?, ?, ?)",
        [title, description, requester, category, priority]
    );
    return findById(result.insertId);
}

// Atualizar atendimento
async function update(id, title, description, requester, category, priority, status) {
    await db.query("UPDATE tickets SET title = ?, description = ?, requester = ?, category = ?, priority = ?, status = ? WHERE id = ?",
        [title, description, requester, category, priority, status, id]
    );
    return findById(id);
}

// Atualizar status
async function updateStatus(id, status) {
    await db.query("UPDATE tickets SET status = ? WHERE id = ?",
        [status, id]
    );
    return findById(id);
}

// Remover atendimento

async function remove(id) {
    const [result] = await db.query("DELETE FROM tickets WHERE id = ?",[id]);

    return result.affectedRows > 0;
}


module.exports = {
    findAll,
    findById,
    create,
    update,
    updateStatus,
    remove
}