import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import OTR from './otr'

createRoot(document.getElementById('poot')).render(
  <StrictMode>
    <OTR />
  </StrictMode>
)
