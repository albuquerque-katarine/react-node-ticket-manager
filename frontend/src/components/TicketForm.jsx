import { useTickets } from "../context/TicketContext";
import { useFormTickets } from "../context/TicketFormContext";

function TicketForm() {

    const {
        addTicket,
        editTicket
    } = useTickets();

    const {
        existingId,
        setExistingId,
        title,
        setTitle,
        description,
        setDescription,
        requester,
        setRequester,
        category,
        setCategory,
        priority,
        setPriority,
        status,
        setStatus
    } = useFormTickets();

    async function saveHandle(event) {

        event.preventDefault();

        const ticket = {
            title,
            description,
            requester,
            category,
            priority,
            status
        };

        if (existingId !== null) {
            await editTicket(existingId, ticket);
        } else {
            await addTicket(ticket);
        }

        cancelHandle();
    }

    function cancelHandle() {
        setExistingId(null);
        setTitle("");
        setDescription("");
        setRequester("");
        setCategory("");
        setPriority("");
        setStatus("ABERTO");
    }

    return (
        <form className="form" onSubmit={saveHandle}>
            <h2>{existingId !== null ? "Atualizar atendimento" : "Novo atendimento"}</h2>

            <input
                type="text"
                placeholder="Informe o título"
                required
                value={title}
                onChange={event => setTitle(event.target.value)}
            />
            <textarea
                type="text"
                placeholder="Descreva o atendimento..."
                value={description}
                onChange={event => setDescription(event.target.value)}
            />
            <input
                type="text"
                placeholder="Nome do solicitante"
                required
                value={requester}
                onChange={event => setRequester(event.target.value)}
            />
            <select
                required
                value={category}
                onChange={event => setCategory(event.target.value)}
            >
                <option value="">Selecione uma categoria...</option>
                <option value="Hardware">Hardware</option>
                <option value="Software">Software</option>
                <option value="Rede">Rede</option>
                <option value="Acesso">Acesso</option>
                <option value="Outros">Outros</option>
            </select>
            <select
                required
                value={priority}
                onChange={event => setPriority(event.target.value)}
            >
                <option value="">Selecione uma prioridade...</option>
                <option value="Baixa">Baixa</option>
                <option value="Média">Média</option>
                <option value="Alta">Alta</option>
                <option value="Crítica">Crítica</option>
            </select>
            {
                existingId !== null && (
                    <select
                        value={status}
                        onChange={event => setStatus(event.target.value)}
                    >
                        <option value="">Selecione um status...</option>
                        <option value="ABERTO">Aberto</option>
                        <option value="EM_ANDAMENTO">Em andamento</option>
                        <option value="AGUARDANDO">Aguardando</option>
                        <option value="CONCLUIDO">Concluído</option>
                    </select>
                )
            }
            <div className="form-action">
                <button type='submit'>{existingId !== null ? "Atualizar" : "Salvar"}</button>
                &nbsp;
                <button type="button" onClick={cancelHandle}>Cancelar</button>
            </div>
        </form>
    );
}

export default TicketForm;