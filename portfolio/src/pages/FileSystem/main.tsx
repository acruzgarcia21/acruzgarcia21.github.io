import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../styles/global.scss'
import FileSystem from './FileSystem'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FileSystem />
  </StrictMode>,
)
