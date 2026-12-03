import { createContext, useContext, useState } from "react";
import { useTickets } from "./TicketContext";

const TicketSearchContext = createContext(null);

export function TicketSearchProvider({ children }) {

    const { tickets } = useTickets();

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("TODAS");

    const filterTickets = tickets.filter(ticket => {
        return filter === "TODAS" || ticket.status === filter;
    });

    const searchTickets = filterTickets.filter(ticket => {
        return (
            ticket.title.toLowerCase().includes(search.toLowerCase()) ||
            ticket.requester.toLowerCase().includes(search.toLowerCase())
        );
    });

    return (
        <TicketSearchContext.Provider value={{
            search,
            setSearch,
            filter,
            setFilter,
            searchTickets
        }}>
            {children}
        </TicketSearchContext.Provider>
    );
}

export function useSearchTickets() {
    return useContext(TicketSearchContext);
}