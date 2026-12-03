const API_URL = "http://localhost:3000/api/tickets";

// Listar atendimentos
export async function getTickets() {
    const response = await fetch(API_URL);

    if(!response.ok) {
        throw new Error("Erro ao buscar atendimentos.");
    }

    return response.json();
}

// Criar atendimento
export async function createTicket(ticket) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(ticket)
    });

    if(!response.ok) {
        throw new Error("Erro ao cadastrar atendimento.");
    }

    return response.json();
}

// Atualizar atendimento
export async function updateTicket(id, ticket) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(ticket)
    });

    if(!response.ok) {
        throw new Error("Erro ao atualizar atendimento.");
    }

    return response.json();
}

// Atualizar status atendimento
export async function updateStatusTicket(id, status) {
    const response = await fetch(`${API_URL}/${id}/status`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({status})
    });

    if(!response.ok) {
        throw new Error("Erro ao atualizar o status do atendimento.");
    }

    return response.json();
}

// Remover atendimento
export async function removeTicket(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw new Error("Erro ao excluir o atendimento.");
    }

    return response.json();
}

