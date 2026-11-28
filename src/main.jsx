import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import '@/index.css'
import { markAppShell } from '@/lib/appShell'

// Tag the document when it runs inside the native app shell (see appShell.js).
markAppShell()

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)