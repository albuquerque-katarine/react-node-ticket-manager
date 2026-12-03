import { useTickets } from "../context/TicketContext";
import { useFormTickets } from "../context/TicketFormContext";
import TicketItem from "./TicketItem";

function TicketList({ search }) {

    const {
        error,
        loadTickets,
        editStatusTicket,
        deleteTicket
    } = useTickets();

    const {
        setExistingId,
        setTitle,
        setDescription,
        setRequester,
        setCategory,
        setPriority,
        setStatus
    } = useFormTickets();

    function editHandle(ticket) {
        setExistingId(ticket.id);
        setTitle(ticket.title);
        setDescription(ticket.description);
        setRequester(ticket.requester);
        setCategory(ticket.category);
        setPriority(ticket.priority);
        setStatus(ticket.status);
    }

    async function deleteHandle(id) {        
        if (window.confirm("Deseja realmente excluir o atendimento?")) {
            await deleteTicket(id);
        }
    }


    return (
        <section className="tickets">

            {
            error ? 
            (
                <div>
                    <p>{error}</p>
                    <button onClick={loadTickets}>
                        Tentar novamente
                    </button>
                </div>
            ) 
            : search.length > 0 ? 
            (
                search.map(ticket => (
                    <article className="tickets-item" key={ticket.id}>
                        <TicketItem
                            ticket={ticket}
                            onEditStatus={() => editStatusTicket(ticket.id, "CONCLUIDO")}
                            onEdit={() => editHandle(ticket)}
                            onDelete={() => deleteHandle(ticket.id)}
                        />
                    </article>
                ))
            ) 
            : 
            (
                <p>Não há atendimento(s) para exibir.</p>
            )}

        </section>
    );
}

export default TicketList;