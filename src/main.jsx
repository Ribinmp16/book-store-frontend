import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import SearchContextShare from './context/SearchContextShare.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GoogleOAuthProvider clientId="225505871684-7hcea70e9958dgr5s82cthidoop64qqt.apps.googleusercontent.com">
       <SearchContextShare>
         <App />
       </SearchContextShare>
      </GoogleOAuthProvider>;
    </BrowserRouter>
  </StrictMode>,
)
