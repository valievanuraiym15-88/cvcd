import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '16px 32px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: 'rgba(10,26,10,0.8)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(34,197,94,0.1)',
    }}>
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '22px' }}>🌿</span>
        <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '20px', fontWeight: '700', color: '#f0faf0' }}>
          LeafAI
        </span>
      </Link>
      <Link to="/detect" style={{
        fontFamily: 'DM Sans, sans-serif', fontSize: '14px', fontWeight: '500',
        color: '#86efac', textDecoration: 'none',
        border: '1px solid rgba(34,197,94,0.3)',
        padding: '8px 20px', borderRadius: '100px',
        transition: 'all 0.2s',
      }}>
        Analyze Plant →
      </Link>
    </nav>
  );
}
