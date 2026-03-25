import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Saludo } from './components/Saludo.jsx'
import { Padre } from './components/Padre.jsx'
import './styles/index.css'
import { Contador } from './components/Contador.jsx'
import { Efecto } from './components/Efecto.jsx'
 
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h1>Bienvenidos a React</h1>
    <Saludo nombre={"Kevin"} apellido={"López"} edad={18}/>
    <hr />
    <Padre />
    <Contador/>
    <Efecto />
  </StrictMode>,
)
 