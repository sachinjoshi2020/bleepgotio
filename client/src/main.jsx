import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Userprovider } from './hooks/Usercontext.jsx'

createRoot(document.getElementById('root')).render(
  <Userprovider>
    <App />
  </Userprovider>
)
