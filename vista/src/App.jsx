import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Canchas from './pages/Canchas';
import Reservas from './pages/Reservas';

function Navigation() {
  const location = useLocation();
  
  const linkStyle = (path) => ({
    color: '#E2E8F0',
    textDecoration: 'none',
    fontSize: '1rem',
    display: 'block',
    padding: '12px 16px',
    borderRadius: '6px',
    marginBottom: '8px',
    transition: 'all 0.3s ease',
    background: location.pathname === path ? '#1E40AF' : 'transparent',
    fontWeight: location.pathname === path ? '600' : '400',
    borderLeft: location.pathname === path ? '4px solid #60A5FA' : '4px solid transparent'
  });

  return (
    <nav style={{ width: '260px', background: '#0F172A', color: 'white', padding: '24px 16px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '0 16px 24px 16px', borderBottom: '1px solid #334155', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.25rem', margin: 0, fontWeight: '700', letterSpacing: '1px', color: '#F8FAFC' }}>SISTEMA ITH</h2>
        <span style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: '500' }}>Gestión de Canchas</span>
      </div>
      <ul style={{ listStyleType: 'none', padding: 0, margin: 0, flex: 1 }}>
        <li><Link to="/" style={linkStyle('/')}>Panel de Control</Link></li>
        <li><Link to="/canchas" style={linkStyle('/canchas')}>Catálogo de Canchas</Link></li>
        <li><Link to="/reservas" style={linkStyle('/reservas')}>Control de Reservas</Link></li>
      </ul>
      <div style={{ fontSize: '0.75rem', color: '#64748B', textAlign: 'center', paddingTop: '12px', borderTop: '1px solid #334155' }}>
        v1.0.0 - Desarrollo Profesional
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <div style={{ display: 'flex', minHeight: '100vh', background: '#F8FAFC', margin: 0 }}>
        <Navigation />
        {/* Agregado minWidth: 0 para controlar la responsividad y evitar desbordes */}
        <main style={{ flex: 1, padding: '40px', boxSizing: 'border-box', overflowY: 'auto', minWidth: 0 }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/canchas" element={<Canchas />} />
            <Route path="/reservas" element={<Reservas />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}