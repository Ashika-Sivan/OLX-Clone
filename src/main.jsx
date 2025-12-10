import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './Components/Contexts/Authi.jsx'
import { ItemsContextProvider } from './Components/Contexts/Item.jsx'




createRoot(document.getElementById('root')).render(
  <ItemsContextProvider>
  <AuthProvider>
    <StrictMode>
      <App />
    </StrictMode>
  </AuthProvider>
  </ItemsContextProvider>
)


