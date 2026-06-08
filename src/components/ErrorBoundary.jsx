import React from 'react';
import { IconWarning } from './icons/Win98Icons';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          background: '#c0c0c0',
          color: '#000',
          fontFamily: "'MS Sans Serif', 'Microsoft Sans Serif', Tahoma, sans-serif",
          fontSize: '11px',
          padding: '12px',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          boxSizing: 'border-box',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
            <IconWarning size={24} />
            Application Error
          </div>
          <div style={{
            background: '#fff',
            borderTop: '2px solid #808080',
            borderLeft: '2px solid #808080',
            borderRight: '2px solid #fff',
            borderBottom: '2px solid #fff',
            padding: '8px',
          }}>
            {this.state.error?.message || 'An unexpected error occurred.'}
          </div>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, error: null })}
            style={{
              marginTop: '4px',
              padding: '3px 14px',
              background: '#c0c0c0',
              borderTop: '2px solid #fff',
              borderLeft: '2px solid #fff',
              borderRight: '2px solid #404040',
              borderBottom: '2px solid #404040',
              color: '#000',
              fontFamily: "'MS Sans Serif', Tahoma, sans-serif",
              fontSize: '11px',
              cursor: 'pointer',
              width: 'fit-content',
            }}
          >
            Dismiss
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
