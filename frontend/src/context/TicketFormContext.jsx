
import { createContext, useContext, useState } from "react";

const TicketFormContext = createContext(null);

export function TicketFormProvider({ children }) {

    const [existingId, setExistingId] = useState(null);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [requester, setRequester] = useState("");
    const [category, setCategory] = useState("");
    const [priority, setPriority] = useState("");
    const [status, setStatus] = useState("ABERTO");
    
    return (
        <TicketFormContext.Provider value={{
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
        }}>
            {children}
        </TicketFormContext.Provider>
    );
}

export function useFormTickets() {
    return useContext(TicketFormContext);
}
