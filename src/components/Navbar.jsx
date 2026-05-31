import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '18px 40px',
      borderBottom: '1px solid #2a2a38',
      background: 'rgba(10,10,15,0.85)',
      backdropFilter: 'blur(12px)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: 'linear-gradient(135deg, #7c6ef5, #a78bfa)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16,
        }}>📋</div>
        <span style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: 20,
          background: 'linear-gradient(90deg, #7c6ef5, #a78bfa)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.5px',
        }}>PasteVault</span>
      </div>

      {/* Nav Links */}
      <div style={{ display: 'flex', gap: 8 }}>
        {[
          { to: '/', label: 'New Paste' },
          { to: '/pastes', label: 'My Pastes' },
        ].map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end
            style={({ isActive }) => ({
              padding: '8px 20px',
              borderRadius: 8,
              textDecoration: 'none',
              fontFamily: "'Syne', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              letterSpacing: '0.3px',
              transition: 'all 0.2s',
              background: isActive ? 'rgba(124,110,245,0.15)' : 'transparent',
              color: isActive ? '#a78bfa' : '#8888a0',
              border: isActive ? '1px solid rgba(124,110,245,0.4)' : '1px solid transparent',
            })}
          >
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export default Navbar
