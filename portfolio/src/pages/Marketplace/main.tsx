import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../styles/global.scss'
import Marketplace from './Marketplace'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Marketplace />
  </StrictMode>,
)
