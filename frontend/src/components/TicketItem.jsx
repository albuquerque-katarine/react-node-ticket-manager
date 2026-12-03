function TicketItem({ ticket, onEditStatus, onEdit, onDelete }) {
    return (
        <>
            <div className="tickets-info">
                <h3 style={{ textDecoration: ticket.status === "CONCLUIDO" ? "line-through" : "none" }} >
                    {ticket.title}
                </h3>
                <p>{ticket.description}</p>
                <p>Solicitante: {ticket.requester}</p>
                <p>Categoria: {ticket.category}</p>
                <strong>Prioridade: {ticket.priority}</strong>
                <p>Status: {ticket.status}</p>
            </div>
            <div className="tickets-action">
                <button type="button" onClick={onEditStatus}>Concluir</button>
                &nbsp;
                <button type="button" onClick={onEdit}>Atualizar</button>
                &nbsp;
                <button type="button" onClick={onDelete} className="tickets-action-btn-delete">Excluir</button>
            </div>
        </>
    );
}

export default TicketItem;