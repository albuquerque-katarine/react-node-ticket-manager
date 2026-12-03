import './App.css'
import Dashboard from './components/Dashboard';
import Header from './components/Header';

import { useTickets } from "./context/TicketContext";
import { useSearchTickets } from './context/TicketSearchContext';
import TicketForm from './components/TicketForm';
import TicketList from './components/TicketList';
import TicketSearch from './components/TicketSearch';

function App() {

  const {
    tickets
  } = useTickets();

  {/* Dashboard */ }

  const open = tickets.filter(item => item.status === "ABERTO").length;
  const inProgress = tickets.filter(item => item.status === "EM_ANDAMENTO").length;
  const waiting = tickets.filter(item => item.status === "AGUARDANDO").length;
  const completed = tickets.filter(item => item.status === "CONCLUIDO").length;;
  const total = tickets.length;

  {/* Pesquisa */ }

  const {
    search,
    setSearch,
    filter,
    setFilter,
    searchTickets
  } = useSearchTickets();
  
  return (
    <>
      {/* Header */}
      
      <Header />

      <main className="main">
        <div className="container main-container">

          {/* Dashboard */}
          
          <Dashboard
            total={total}
            open={open}
            inProgress={inProgress}
            waiting={waiting}
            completed={completed}
          />

          {/* Formulário */}

          <TicketForm/>

          {/* Pesquisa */}

          <TicketSearch
            search={search}
            filter={filter}
            setSearch={event => setSearch(event.target.value)}
            setFilter={event => setFilter(event.target.value)}
          />          

          {/* Atendimentos */}

          <TicketList
            search={searchTickets}                      
          />

        </div>
      </main>
    </>
  )
}

export default App;
