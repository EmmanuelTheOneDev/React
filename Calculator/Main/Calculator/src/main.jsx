// CHANGED: Import React's StrictMode wrapper for development checks.
import { StrictMode } from 'react'
// CHANGED: Import the browser renderer that mounts React into index.html.
import { createRoot } from 'react-dom/client'
// CHANGED: Import the calculator component that should appear in the browser.
import Calculator from './Calculator.jsx'
// CHANGED: Load the global stylesheet for the application.
import './index.css'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Calculator />
  </StrictMode>,
)
