function TicketSearch({ search, filter, setSearch, setFilter }) {
    return (
        <section className="search">
            <h2>Atendimentos</h2>
            <input
                type="search"
                placeholder="Buscar por atendimento"
                value={search}
                onChange={setSearch}
            />
            <select
                value={filter}
                onChange={setFilter}
            >
                <option value="TODAS">Todas</option>
                <option value="ABERTO">Aberto</option>
                <option value="EM_ANDAMENTO">Em andamento</option>
                <option value="AGUARDANDO">Aguardando</option>
                <option value="CONCLUIDO">Concluído</option>
            </select>
        </section>
    )
}

export default TicketSearch;