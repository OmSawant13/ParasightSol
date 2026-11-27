import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Critical UI Rendering Error:', error, errorInfo);
    this.setState({ errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          backgroundColor: '#171717',
          color: '#F7F7F4',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          fontFamily: 'system-ui, -apple-system, sans-serif'
        }}>
          <div style={{
            maxWidth: '640px',
            width: '100%',
            backgroundColor: '#1E1E1E',
            border: '1px solid #D7F36A',
            borderRadius: '16px',
            padding: '32px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
          }}>
            <div style={{
              display: 'inline-block',
              padding: '4px 12px',
              borderRadius: '9999px',
              backgroundColor: '#D7F36A',
              color: '#171717',
              fontSize: '11px',
              fontWeight: '900',
              fontFamily: 'monospace',
              marginBottom: '16px'
            }}>
              RENDER RECOVERY
            </div>
            <h1 style={{ fontSize: '20px', fontWeight: '900', margin: '0 0 12px 0', color: '#FFFFFF' }}>
              Interface Render Alert
            </h1>
            <p style={{ fontSize: '14px', color: '#777777', margin: '0 0 20px 0', lineHeight: 1.5 }}>
              A client runtime component exception occurred. Click reload below to refresh the production bundle.
            </p>
            <pre style={{
              backgroundColor: '#0F0F0F',
              padding: '16px',
              borderRadius: '8px',
              fontSize: '12px',
              color: '#D7F36A',
              overflow: 'auto',
              maxHeight: '200px',
              fontFamily: 'monospace'
            }}>
              {this.state.error?.toString()}
            </pre>
            <button
              onClick={() => window.location.reload()}
              style={{
                marginTop: '20px',
                backgroundColor: '#D7F36A',
                color: '#171717',
                border: 'none',
                fontWeight: '900',
                fontSize: '13px',
                padding: '10px 24px',
                borderRadius: '9999px',
                cursor: 'pointer'
              }}
            >
              Reload Interface
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
)
