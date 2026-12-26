import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../styles/global.scss'
import CursedKnight from './CursedKnight'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CursedKnight />
  </StrictMode>,
)
