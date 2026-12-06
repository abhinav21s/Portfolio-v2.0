import React from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import Desktop from './os/Desktop'
import './os/system.css'
createRoot(document.getElementById('root')!).render(<React.StrictMode><BrowserRouter future={{v7_startTransition:true,v7_relativeSplatPath:true}}><Desktop/></BrowserRouter></React.StrictMode>)

