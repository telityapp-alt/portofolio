import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from '@/components/theme-provider'
import { AlbumProvider } from '@/components/ui/album'
import Dock from '@/components/dock/dock'
import App from './App'
import './globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <AlbumProvider>
          <App />
          <Dock />
        </AlbumProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
