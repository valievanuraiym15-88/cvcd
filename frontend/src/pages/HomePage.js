import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const stats = [
  { value: '38+', label: 'Disease Classes' },
  { value: '99%', label: 'Uptime SLA' },
  { value: '<3s', label: 'Analysis Time' },
  { value: 'Free', label: 'To Use' },
];

const features = [
  {
    icon: '🔬',
    title: 'Deep Learning AI',
    desc: 'Powered by ResNet-50 trained on thousands of plant disease samples for accurate identification.',
  },
  {
    icon: '⚡',
    title: 'Instant Results',
    desc: 'Upload a photo and receive diagnosis with confidence scores in seconds, not hours.',
  },
  {
    icon: '💊',
    title: 'Treatment Plans',
    desc: 'Each diagnosis comes with actionable treatment recommendations tailored to the disease.',
  },
  {
    icon: '📱',
    title: 'Works Everywhere',
    desc: 'Use from your phone in the field or desktop in the office — fully mobile responsive.',
  },
  {
    icon: '🌿',
    title: '38+ Plant Diseases',
    desc: 'Covers tomatoes, potatoes, apples, grapes, corn and many more common crops.',
  },
  {
    icon: '🔒',
    title: 'Privacy First',
    desc: 'Images are processed and immediately discarded. We never store your farm photos.',
  },
];

const steps = [
  { num: '01', title: 'Photograph the Leaf', desc: 'Take a clear photo of the affected leaf in natural light.' },
  { num: '02', title: 'Upload & Analyze', desc: 'Drop your image and our AI model analyzes the leaf structure.' },
  { num: '03', title: 'Get the Diagnosis', desc: 'Receive the disease name, confidence score, and treatment plan.' },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '120px 24px 80px',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Background decoration */}
        <div style={{
          position: 'absolute', top: '20%', left: '50%',
          transform: 'translateX(-50%)',
          width: '600px', height: '600px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', top: '10%', right: '5%',
          fontSize: '120px', opacity: '0.04',
          animation: 'float 8s ease-in-out infinite',
          userSelect: 'none',
        }}>🌿</div>
        <div style={{
          position: 'absolute', bottom: '15%', left: '3%',
          fontSize: '80px', opacity: '0.04',
          animation: 'float 10s ease-in-out infinite 2s',
          userSelect: 'none',
        }}>🍃</div>

        <div style={{ maxWidth: '800px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)',
            borderRadius: '100px', padding: '8px 18px', marginBottom: '32px',
          }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', display: 'inline-block', animation: 'pulse 2s infinite' }} />
            <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', color: '#86efac', fontWeight: '500' }}>
              AI-Powered Agriculture Platform
            </span>
          </div>

          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(40px, 7vw, 76px)',
            fontWeight: '800', color: '#f0faf0',
            lineHeight: '1.1', margin: '0 0 24px',
          }}>
            Detect Plant Diseases
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #22c55e, #86efac)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              Before They Spread
            </span>
          </h1>

          <p style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '18px', color: '#6b8f6b',
            lineHeight: '1.8', margin: '0 auto 48px',
            maxWidth: '560px',
          }}>
            Upload a photo of any plant leaf and our deep learning model identifies diseases instantly — saving your harvest before it's too late.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/detect" className="btn-primary" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none',
              fontSize: '16px', padding: '16px 36px',
            }}>
              🌿 Analyze Your Plant
            </Link>
            <a href="#how-it-works" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              border: '1px solid rgba(34,197,94,0.25)', color: '#86efac',
              padding: '16px 36px', borderRadius: '100px',
              fontSize: '16px', fontWeight: '500',
              textDecoration: 'none', fontFamily: 'DM Sans, sans-serif',
              transition: 'all 0.3s',
            }}>
              How it works ↓
            </a>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section style={{
        borderTop: '1px solid rgba(34,197,94,0.1)',
        borderBottom: '1px solid rgba(34,197,94,0.1)',
        padding: '32px 24px',
        background: 'rgba(34,197,94,0.03)',
      }}>
        <div style={{
          maxWidth: '1000px', margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '24px', textAlign: 'center',
        }}>
          {stats.map((s, i) => (
            <div key={i}>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '36px', fontWeight: '800', color: '#22c55e' }}>{s.value}</div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', color: '#4a7a4a', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '100px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(28px, 4vw, 48px)', color: '#f0faf0', margin: '0 0 16px' }}>
            Everything Farmers Need
          </h2>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '16px', color: '#4a7a4a', margin: 0 }}>
            Professional-grade plant diagnostics, free for every farm.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
        }}>
          {features.map((f, i) => (
            <div key={i} className="glass-card" style={{
              padding: '28px',
              transition: 'all 0.3s ease',
              cursor: 'default',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.borderColor = 'rgba(34,197,94,0.3)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(34,197,94,0.15)';
            }}>
              <div style={{ fontSize: '32px', marginBottom: '16px' }}>{f.icon}</div>
              <h3 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '20px', color: '#e2f5e2', margin: '0 0 10px'
              }}>{f.title}</h3>
              <p style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '15px', color: '#4a7a4a', lineHeight: '1.6', margin: 0
              }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" style={{
        padding: '100px 24px',
        background: 'rgba(34,197,94,0.02)',
        borderTop: '1px solid rgba(34,197,94,0.08)',
        borderBottom: '1px solid rgba(34,197,94,0.08)',
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(28px, 4vw, 48px)', color: '#f0faf0', margin: '0 0 64px' }}>
            How It Works
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '40px' }}>
            {steps.map((step, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '48px', fontWeight: '700',
                  color: 'rgba(34,197,94,0.15)',
                  marginBottom: '16px', lineHeight: 1,
                }}>{step.num}</div>
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '20px', color: '#e2f5e2', margin: '0 0 10px' }}>
                  {step.title}
                </h3>
                <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '15px', color: '#4a7a4a', lineHeight: '1.6', margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '120px 24px', textAlign: 'center' }}>
        <div style={{
          maxWidth: '600px', margin: '0 auto',
          background: 'radial-gradient(ellipse at center, rgba(34,197,94,0.08) 0%, transparent 70%)',
          padding: '60px 40px', borderRadius: '32px',
          border: '1px solid rgba(34,197,94,0.15)',
        }}>
          <div style={{ fontSize: '60px', marginBottom: '24px', animation: 'float 6s ease-in-out infinite' }}>🌱</div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '36px', color: '#f0faf0', margin: '0 0 16px' }}>
            Ready to Protect Your Crops?
          </h2>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '16px', color: '#4a7a4a', margin: '0 0 36px', lineHeight: '1.6' }}>
            Upload your first plant photo and see AI-powered diagnostics in action.
          </p>
          <Link to="/detect" className="btn-primary" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            textDecoration: 'none', fontSize: '16px', padding: '16px 36px',
          }}>
            Start Free Analysis →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid rgba(34,197,94,0.08)',
        padding: '24px',
        textAlign: 'center',
      }}>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', color: '#2a4a2a', margin: 0 }}>
          🌿 LeafAI — AI Agriculture Platform · Built with ResNet-50 · Open Source
        </p>
      </footer>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
      `}</style>
    </div>
  );
}
