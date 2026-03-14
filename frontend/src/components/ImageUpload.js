import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';

export default function ImageUpload({ onImageSelect, isAnalyzing }) {
  const [preview, setPreview] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    onImageSelect(file);
    setDragActive(false);
  }, [onImageSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    maxFiles: 1,
    onDragEnter: () => setDragActive(true),
    onDragLeave: () => setDragActive(false),
  });

  const clearImage = (e) => {
    e.stopPropagation();
    setPreview(null);
    onImageSelect(null);
  };

  return (
    <div style={{ width: '100%' }}>
      {!preview ? (
        <div
          {...getRootProps()}
          style={{
            border: `2px dashed ${isDragActive ? '#22c55e' : 'rgba(34,197,94,0.3)'}`,
            borderRadius: '20px',
            padding: '60px 40px',
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            background: isDragActive
              ? 'rgba(34,197,94,0.08)'
              : 'rgba(255,255,255,0.02)',
            transform: isDragActive ? 'scale(1.01)' : 'scale(1)',
          }}
        >
          <input {...getInputProps()} />

          {/* Upload icon */}
          <div style={{
            width: '80px', height: '80px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(31,122,31,0.3), rgba(34,197,94,0.15))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 24px',
            fontSize: '36px',
            border: '1px solid rgba(34,197,94,0.2)',
            transition: 'all 0.3s ease',
            transform: isDragActive ? 'scale(1.1)' : 'scale(1)',
          }}>
            {isDragActive ? '🌿' : '📸'}
          </div>

          <p style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: '22px', fontWeight: '600',
            color: '#e2f5e2', margin: '0 0 8px'
          }}>
            {isDragActive ? 'Drop your leaf photo here' : 'Upload a plant leaf photo'}
          </p>
          <p style={{
            fontFamily: 'DM Sans, sans-serif',
            color: '#6b8f6b', fontSize: '14px', margin: '0 0 24px'
          }}>
            Drag & drop or click to select · JPG, PNG, WEBP
          </p>

          <button className="btn-primary" style={{ pointerEvents: 'none' }}>
            Choose Photo
          </button>

          <p style={{
            fontFamily: 'DM Sans, sans-serif',
            color: '#3d5c3d', fontSize: '12px', marginTop: '16px'
          }}>
            For best results, photograph a single leaf in good lighting
          </p>
        </div>
      ) : (
        <div style={{ position: 'relative', borderRadius: '20px', overflow: 'hidden' }}>
          {/* Preview image */}
          <img
            src={preview}
            alt="Plant preview"
            style={{
              width: '100%', maxHeight: '420px',
              objectFit: 'cover', borderRadius: '20px',
              display: 'block',
              filter: isAnalyzing ? 'brightness(0.7)' : 'brightness(1)',
              transition: 'filter 0.5s ease',
            }}
          />

          {/* Scan animation overlay */}
          {isAnalyzing && (
            <div style={{ position: 'absolute', inset: 0, borderRadius: '20px', overflow: 'hidden' }}>
              {/* Grid overlay */}
              <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: 'linear-gradient(rgba(34,197,94,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.1) 1px, transparent 1px)',
                backgroundSize: '30px 30px',
              }} />

              {/* Scanning line */}
              <div style={{
                position: 'absolute', left: 0, right: 0,
                height: '3px',
                background: 'linear-gradient(90deg, transparent, #22c55e, transparent)',
                boxShadow: '0 0 20px rgba(34,197,94,0.8)',
                animation: 'scan 1.8s ease-in-out infinite',
              }} />

              {/* Center text */}
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: '12px',
              }}>
                <div style={{
                  width: '60px', height: '60px',
                  border: '3px solid rgba(34,197,94,0.3)',
                  borderTop: '3px solid #22c55e',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                }} />
                <p style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  color: '#22c55e', fontSize: '13px', fontWeight: '500',
                  background: 'rgba(0,0,0,0.6)', padding: '6px 14px', borderRadius: '100px',
                  letterSpacing: '1px'
                }}>
                  ANALYZING LEAF STRUCTURE...
                </p>
              </div>

              {/* Corner brackets */}
              {['top-3 left-3', 'top-3 right-3', 'bottom-3 left-3', 'bottom-3 right-3'].map((pos, i) => (
                <div key={i} style={{
                  position: 'absolute',
                  top: i < 2 ? '12px' : 'auto',
                  bottom: i >= 2 ? '12px' : 'auto',
                  left: i % 2 === 0 ? '12px' : 'auto',
                  right: i % 2 === 1 ? '12px' : 'auto',
                  width: '24px', height: '24px',
                  borderTop: i < 2 ? '2px solid #22c55e' : 'none',
                  borderBottom: i >= 2 ? '2px solid #22c55e' : 'none',
                  borderLeft: i % 2 === 0 ? '2px solid #22c55e' : 'none',
                  borderRight: i % 2 === 1 ? '2px solid #22c55e' : 'none',
                }} />
              ))}
            </div>
          )}

          {/* Clear button */}
          {!isAnalyzing && (
            <button
              onClick={clearImage}
              style={{
                position: 'absolute', top: '12px', right: '12px',
                background: 'rgba(0,0,0,0.7)', color: 'white',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '50%', width: '36px', height: '36px',
                cursor: 'pointer', fontSize: '16px', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                backdropFilter: 'blur(8px)',
                transition: 'all 0.2s',
              }}
            >
              ✕
            </button>
          )}
        </div>
      )}
    </div>
  );
}
