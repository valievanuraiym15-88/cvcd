import React from 'react';

const severityConfig = {
  none:     { color: '#22c55e', bg: 'rgba(34,197,94,0.1)',   label: 'No Disease',       bar: '#22c55e' },
  medium:   { color: '#eab308', bg: 'rgba(234,179,8,0.1)',   label: 'Moderate Risk',    bar: '#eab308' },
  high:     { color: '#f97316', bg: 'rgba(249,115,22,0.1)',  label: 'High Risk',        bar: '#f97316' },
  critical: { color: '#ef4444', bg: 'rgba(239,68,68,0.1)',   label: 'Critical',         bar: '#ef4444' },
  unknown:  { color: '#94a3b8', bg: 'rgba(148,163,184,0.1)', label: 'Unknown',          bar: '#94a3b8' },
};

export default function ResultCard({ result }) {
  const severity = result.severity || 'unknown';
  const cfg = severityConfig[severity] || severityConfig.unknown;
  const confidence = Math.round((result.confidence || 0) * 100);

  return (
    <div style={{
      background: 'rgba(255,255,255,0.04)',
      border: `1px solid ${cfg.color}33`,
      borderRadius: '20px',
      padding: '32px',
      animation: 'fadeInUp 0.5s ease forwards',
    }}>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fillBar {
          from { width: 0%; }
          to { width: ${confidence}%; }
        }
      `}</style>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '24px', gap: '16px' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <span style={{ fontSize: '28px' }}>{result.icon || '🔬'}</span>
            <span style={{
              background: cfg.bg,
              color: cfg.color,
              padding: '4px 12px',
              borderRadius: '100px',
              fontSize: '12px',
              fontWeight: '600',
              fontFamily: 'DM Sans, sans-serif',
              letterSpacing: '0.5px',
            }}>
              {cfg.label}
            </span>
          </div>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: '26px', fontWeight: '700',
            color: '#f0faf0', margin: '0',
            lineHeight: '1.2'
          }}>
            {result.disease}
          </h2>
        </div>

        {/* Confidence circle */}
        <div style={{
          width: '80px', height: '80px', flexShrink: 0,
          borderRadius: '50%',
          background: `conic-gradient(${cfg.color} ${confidence * 3.6}deg, rgba(255,255,255,0.05) 0deg)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative',
        }}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '50%',
            background: '#0d2b0d',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '16px', fontWeight: '700', color: cfg.color, lineHeight: 1 }}>
              {confidence}%
            </span>
            <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '9px', color: '#4a7a4a', marginTop: '1px' }}>
              confidence
            </span>
          </div>
        </div>
      </div>

      {/* Confidence bar */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', color: '#6b8f6b' }}>Analysis Confidence</span>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '13px', color: cfg.color }}>{result.confidence_percent}</span>
        </div>
        <div style={{ height: '6px', background: 'rgba(255,255,255,0.06)', borderRadius: '100px', overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            background: `linear-gradient(90deg, ${cfg.color}88, ${cfg.color})`,
            borderRadius: '100px',
            animation: 'fillBar 1s ease forwards',
            width: `${confidence}%`,
          }} />
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: 'rgba(34,197,94,0.1)', margin: '0 0 24px' }} />

      {/* Treatment section */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <span style={{ fontSize: '16px' }}>💊</span>
          <h3 style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '14px', fontWeight: '600',
            color: '#94c994', margin: 0,
            textTransform: 'uppercase', letterSpacing: '0.8px'
          }}>
            Treatment Recommendation
          </h3>
        </div>
        <p style={{
          fontFamily: 'DM Sans, sans-serif',
          fontSize: '15px', color: '#b8d8b8',
          lineHeight: '1.7', margin: 0,
          background: 'rgba(34,197,94,0.04)',
          padding: '16px',
          borderRadius: '12px',
          border: '1px solid rgba(34,197,94,0.08)',
        }}>
          {result.treatment}
        </p>
      </div>

      {/* Raw label in footer */}
      <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '12px', color: '#3d5c3d' }}>Model label:</span>
        <code style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '11px', color: '#4a7a4a',
          background: 'rgba(34,197,94,0.06)',
          padding: '2px 8px', borderRadius: '6px',
        }}>
          {result.raw_label}
        </code>
      </div>
    </div>
  );
}
