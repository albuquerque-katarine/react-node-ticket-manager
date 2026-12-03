import { createContext, useContext, useEffect, useState } from "react";

import {
    getTickets,
    createTicket,
    updateTicket,
    updateStatusTicket,
    removeTicket
} from "../services/TicketService";

const TicketContext = createContext(null);

export function TicketProvider({ children }) {

    const [tickets, setTickets] = useState([]);
    const [error, setError] = useState("");

    async function loadTickets() {
        try {
            setError("");
            const data = await getTickets();
            setTickets(data);
        } catch (error) {
            setError(error.message);
        }
    }

    useEffect(() => {
        loadTickets();
    }, []);

    async function addTicket(ticket) {
        const newTicket = await createTicket(ticket);
        setTickets(current => [newTicket, ...current]);
    }

    async function editTicket(id, ticket) {
        const updateTickets = await updateTicket(id, ticket);

        setTickets(current => current.map(item => item.id === id ? updateTickets : item));
    }

    async function editStatusTicket(id, status) {
        const updateStatus = await updateStatusTicket(id, status);

        setTickets(current => current.map(item => item.id === id ? updateStatus : item));
    }

    async function deleteTicket(id) {
        try {
            await removeTicket(id);

            setTickets(current => current.filter(item => String(item.id) !== String(id))
            );

        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <TicketContext.Provider value={{
            tickets,
            error,
            loadTickets,
            addTicket,
            editTicket,
            editStatusTicket,
            deleteTicket
        }}>
            {children}
        </TicketContext.Provider>
    );
}

export function useTickets() {
    return useContext(TicketContext);
}