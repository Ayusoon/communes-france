import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { FavorisProvider } from './context/FavorisContext.jsx'

// BrowserRouter active la navigation, FavorisProvider partage les favoris
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <FavorisProvider>
        <App />
      </FavorisProvider>
    </BrowserRouter>
  </StrictMode>,
)
