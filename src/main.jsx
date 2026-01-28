import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { EcoProvider } from './context/EcoContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <EcoProvider>
        <App />
      </EcoProvider>
    </BrowserRouter>
  </StrictMode>,
)
