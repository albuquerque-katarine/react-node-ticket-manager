import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { TicketProvider } from './context/TicketContext.jsx'
import { TicketFormProvider } from './context/TicketFormContext.jsx'
import { TicketSearchProvider } from './context/TicketSearchContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TicketProvider>
      <TicketFormProvider>
        <TicketSearchProvider>
          <App />
        </TicketSearchProvider>
      </TicketFormProvider>
    </TicketProvider>
  </StrictMode>,
)
