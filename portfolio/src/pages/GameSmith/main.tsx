import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../styles/global.scss'
import GameSmith from './GameSmith'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GameSmith />
  </StrictMode>,
)
