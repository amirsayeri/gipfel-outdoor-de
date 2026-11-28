import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles.css';

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error('GIPFEL React-Fehler:', error, info);
  }
  render() {
    if (this.state.error) {
      return (
        <main style={{minHeight:'100vh', display:'grid', placeItems:'center', padding:'24px', background:'#f8f8f4', color:'#17211b', fontFamily:'Arial, sans-serif'}}>
          <section style={{maxWidth:'700px', width:'100%', background:'#fff', padding:'35px', borderRadius:'20px', boxShadow:'0 10px 34px #18221b15'}}>
            <h1 style={{fontSize:'26px'}}>Beim Laden ist ein Fehler aufgetreten.</h1>
            <p>Bitte kopiere die Fehlermeldung und schicke sie dem Entwickler. Du findest weitere Details in der Browser-Konsole (F12).</p>
            <pre style={{whiteSpace:'pre-wrap', overflowWrap:'anywhere', fontSize:'14px', color:'#ad3737', background:'#fff3f2', padding:'15px', borderRadius:'12px'}}>{String(this.state.error?.message || this.state.error)}</pre>
            <button onClick={() => location.reload()} style={{background:'#d8f26b', border:0, borderRadius:'8px', padding:'12px 24px', cursor:'pointer'}}>Erneut versuchen</button>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppErrorBoundary><App /></AppErrorBoundary>
    </BrowserRouter>
  </React.StrictMode>
);
