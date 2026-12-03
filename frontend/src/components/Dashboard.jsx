function Dashboard({ total, open, inProgress, waiting, completed }) {
    return (
        <section className="dashboard">

            <article className="dashboard-item">
                <h3>Total</h3>
                <strong>{ total }</strong>
            </article>

            <article className="dashboard-item">
                <h3>Abertos</h3>
                <strong>{ open }</strong>
            </article>

            <article className="dashboard-item">
                <h3>Em andamento</h3>
                <strong>{ inProgress }</strong>
            </article>

            <article className="dashboard-item">
                <h3>Aguardando</h3>
                <strong>{ waiting }</strong>
            </article>

            <article className="dashboard-item">
                <h3>Concluídos</h3>
                <strong>{ completed }</strong>
            </article>
            
        </section>
    )
}

export default Dashboard;