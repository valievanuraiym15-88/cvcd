import React, { useState } from 'react';
import axios from 'axios';
import ImageUpload from '../components/ImageUpload';
import ResultCard from '../components/ResultCard';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export default function DetectPage() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleImageSelect = (file) => {
    setSelectedFile(file);
    setResult(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    setResult(null);
    setError(null);

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await axios.post(`${API_BASE}/plant-disease`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 60000,
      });
      setResult(response.data);
    } catch (err) {
      if (err.code === 'ECONNREFUSED' || !err.response) {
        setError('Cannot connect to the backend. Make sure the FastAPI server is running on port 8000.');
      } else if (err.response?.status === 503) {
        setError('AI model is still loading. Please wait a moment and try again.');
      } else {
        setError(err.response?.data?.detail || 'Analysis failed. Please try again with a clear leaf photo.');
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setResult(null);
    setError(null);
  };

  return (
    <div style={{ minHeight: '100vh', padding: '100px 24px 60px' }}>
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>

        {/* Page header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)',
            borderRadius: '100px', padding: '6px 16px', marginBottom: '20px',
          }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', color: '#86efac', letterSpacing: '1px' }}>
              AI MODEL: ResNet-50
            </span>
          </div>
          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(30px, 5vw, 52px)',
            color: '#f0faf0', margin: '0 0 16px', lineHeight: '1.2',
          }}>
            Plant Disease Detection
          </h1>
          <p style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '17px', color: '#4a7a4a',
            maxWidth: '480px', margin: '0 auto', lineHeight: '1.7',
          }}>
            Upload a clear photo of a plant leaf. Our AI will identify any diseases and recommend treatment.
          </p>
        </div>

        {/* Main panel */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: result ? '1fr 1fr' : '1fr',
          gap: '28px',
          alignItems: 'start',
          transition: 'all 0.4s ease',
        }}>
          {/* Upload panel */}
          <div className="glass-card" style={{ padding: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h2 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '16px', fontWeight: '600', color: '#94c994', margin: 0, textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                📸 Upload Photo
              </h2>
              {selectedFile && !isAnalyzing && (
                <button onClick={handleReset} style={{
                  background: 'none', border: '1px solid rgba(255,255,255,0.1)',
                  color: '#4a7a4a', padding: '4px 12px', borderRadius: '100px',
                  cursor: 'pointer', fontSize: '12px', fontFamily: 'DM Sans, sans-serif',
                }}>
                  Reset
                </button>
              )}
            </div>

            <ImageUpload onImageSelect={handleImageSelect} isAnalyzing={isAnalyzing} />

            {/* Analyze button */}
            {selectedFile && !isAnalyzing && !result && (
              <button
                onClick={handleAnalyze}
                className="btn-primary"
                style={{ width: '100%', marginTop: '20px', fontSize: '16px', padding: '16px' }}
              >
                🔬 Analyze Plant Disease
              </button>
            )}

            {/* Analyzing state */}
            {isAnalyzing && (
              <div style={{
                marginTop: '20px', padding: '16px',
                background: 'rgba(34,197,94,0.06)',
                border: '1px solid rgba(34,197,94,0.15)',
                borderRadius: '12px', textAlign: 'center',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                  <div style={{
                    width: '18px', height: '18px',
                    border: '2px solid rgba(34,197,94,0.3)',
                    borderTop: '2px solid #22c55e',
                    borderRadius: '50%', animation: 'spin 1s linear infinite',
                  }} />
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '13px', color: '#22c55e' }}>
                    Running inference...
                  </span>
                </div>
                <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '12px', color: '#3d5c3d', margin: '8px 0 0' }}>
                  First run may take 30–60s while the model initializes
                </p>
              </div>
            )}

            {/* Success — analyze again */}
            {result && !isAnalyzing && (
              <button
                onClick={() => { setResult(null); }}
                style={{
                  width: '100%', marginTop: '20px',
                  background: 'rgba(34,197,94,0.08)',
                  border: '1px solid rgba(34,197,94,0.2)',
                  color: '#86efac', padding: '14px',
                  borderRadius: '100px', cursor: 'pointer',
                  fontSize: '15px', fontFamily: 'DM Sans, sans-serif', fontWeight: '500',
                  transition: 'all 0.2s',
                }}
              >
                Analyze Again
              </button>
            )}

            {/* Error */}
            {error && (
              <div style={{
                marginTop: '20px', padding: '16px',
                background: 'rgba(239,68,68,0.08)',
                border: '1px solid rgba(239,68,68,0.2)',
                borderRadius: '12px',
              }}>
                <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', color: '#fca5a5', margin: 0, lineHeight: '1.5' }}>
                  ⚠️ {error}
                </p>
              </div>
            )}
          </div>

          {/* Result panel */}
          {result && (
            <div>
              <div style={{ marginBottom: '20px' }}>
                <h2 style={{
                  fontFamily: 'DM Sans, sans-serif', fontSize: '16px', fontWeight: '600',
                  color: '#94c994', margin: 0, textTransform: 'uppercase', letterSpacing: '0.8px'
                }}>
                  🔬 Diagnosis Result
                </h2>
              </div>
              <ResultCard result={result} />
            </div>
          )}
        </div>

        {/* Tips */}
        {!selectedFile && (
          <div style={{ marginTop: '48px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            {[
              { icon: '☀️', title: 'Good Lighting', desc: 'Natural daylight gives the best results for disease detection.' },
              { icon: '🔍', title: 'Single Leaf', desc: 'Focus on one leaf, filling most of the frame.' },
              { icon: '📐', title: 'Flat Angle', desc: 'Photograph the leaf flat, avoiding extreme angles.' },
            ].map((tip, i) => (
              <div key={i} style={{
                padding: '20px',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(34,197,94,0.08)',
                borderRadius: '16px',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '28px', marginBottom: '8px' }}>{tip.icon}</div>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', fontWeight: '600', color: '#6b8f6b', marginBottom: '4px' }}>{tip.title}</div>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '12px', color: '#3d5c3d', lineHeight: '1.5' }}>{tip.desc}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes scan {
          0% { top: -10%; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }
      `}</style>
    </div>
  );
}
