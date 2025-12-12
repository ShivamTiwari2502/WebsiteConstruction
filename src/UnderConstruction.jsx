import React, { useState, useEffect } from 'react';

const UnderConstruction = () => {
  const [text, setText] = useState('');
  const fullText = "Building Something Amazing...";

  // Typewriter effect logic
  useEffect(() => {
    let index = 0;
    const typeWriter = setInterval(() => {
      setText((prev) => prev + fullText.charAt(index));
      index++;
      if (index === fullText.length) clearInterval(typeWriter);
    }, 100);

    return () => clearInterval(typeWriter);
  }, []);

  return (
    <div style={styles.container}>
      {/* Background Animated Blobs */}
      <div style={styles.blob1}></div>
      <div style={styles.blob2}></div>

      <div style={styles.content}>
        {/* Animated Gears SVG */}
        <div style={styles.gearWrapper}>
          <svg style={styles.gearLeft} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
          
          <svg style={styles.gearRight} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
        </div>

        {/* Main Text */}
        <h1 style={styles.title}>Under Construction</h1>
        
        {/* Typewriter Subtext */}
        <p style={styles.subtitle}>
          {text}<span style={styles.cursor}>|</span>
        </p>

        {/* Progress Bar */}
        <div style={styles.progressContainer}>
          <div style={styles.progressBar}></div>
        </div>
      </div>
      
      {/* Inject Keyframes into DOM */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes reverse-spin {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes load {
          0% { width: 10%; }
          50% { width: 60%; }
          100% { width: 90%; }
        }
        @keyframes float {
          0% { transform: translate(0, 0); }
          50% { transform: translate(-20px, 20px); }
          100% { transform: translate(0, 0); }
        }
      `}</style>
    </div>
  );
};

// CSS Styles Object
const styles = {
  container: {
    height: '100vh',
    width: '100vw',
    backgroundColor: '#0f172a', // Dark Slate
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    color: '#e2e8f0',
  },
  content: {
    zIndex: 10,
    textAlign: 'center',
    padding: '2rem',
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
    borderRadius: '20px',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    maxWidth: '500px',
    width: '90%',
  },
  gearWrapper: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '20px',
    position: 'relative',
    height: '100px',
  },
  gearLeft: {
    width: '80px',
    height: '80px',
    color: '#fbbf24', // Amber
    animation: 'spin 4s linear infinite',
    position: 'absolute',
    left: '35%',
  },
  gearRight: {
    width: '50px',
    height: '50px',
    color: '#94a3b8', // Slate
    animation: 'reverse-spin 3s linear infinite',
    position: 'absolute',
    left: '52%',
    top: '40px',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    marginBottom: '10px',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    background: 'linear-gradient(90deg, #fbbf24, #f59e0b)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#cbd5e1',
    minHeight: '1.5rem',
    marginBottom: '30px',
  },
  cursor: {
    animation: 'blink 1s step-end infinite',
    fontWeight: 'bold',
    color: '#fbbf24',
  },
  progressContainer: {
    width: '100%',
    height: '6px',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: '3px',
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#fbbf24',
    width: '50%',
    animation: 'load 2s ease-in-out infinite alternate',
    borderRadius: '3px',
  },
  blob1: {
    position: 'absolute',
    top: '-10%',
    left: '-10%',
    width: '400px',
    height: '400px',
    borderRadius: '50%',
    background: '#7c3aed',
    filter: 'blur(80px)',
    opacity: 0.3,
    animation: 'float 8s ease-in-out infinite',
  },
  blob2: {
    position: 'absolute',
    bottom: '-10%',
    right: '-10%',
    width: '300px',
    height: '300px',
    borderRadius: '50%',
    background: '#2563eb',
    filter: 'blur(80px)',
    opacity: 0.3,
    animation: 'float 6s ease-in-out infinite reverse',
  }
};

export default UnderConstruction;