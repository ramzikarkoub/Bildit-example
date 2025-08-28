import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Snippet from './pages/Snippet.jsx'
import WidgetDemo from './pages/WidgetDemo.jsx'
import './styles.css'

function App(){
  return (
    <BrowserRouter>
      <header>
        <div className="nav container">
          <div className="brand">BILDIT‑Style Demo</div>
          <nav style={{display:'flex', gap:12}}>
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/snippet">Snippet</NavLink>
            <NavLink to="/widget">React Module</NavLink>
          </nav>
        </div>
      </header>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/snippet" element={<Snippet/>} />
        <Route path="/widget" element={<WidgetDemo/>} />
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App/>)
