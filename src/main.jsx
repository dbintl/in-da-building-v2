import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

// Never a silent black screen: if rendering ever fails, show crisis help
// and a reload button instead of an empty dark page.
class ErrorBoundary extends React.Component {
  constructor(props){ super(props); this.state={ failed:false }; }
  static getDerivedStateFromError(){ return { failed:true }; }
  componentDidCatch(error){ try{ console.error('In Da Building render error', error); }catch{} }
  render(){
    if(this.state.failed){
      return (
        <main style={{maxWidth:640,margin:'40px auto',padding:24,color:'#f5f5f2',fontFamily:'system-ui,sans-serif'}}>
          <h1>🏙️ IN DA BUILDING</h1>
          <p>Something hiccuped loading the building. Emergency help is always free: in crisis call or text <a href="tel:988" style={{color:'#ffcf3f'}}>988</a>, text HOME to <a href="sms:741741" style={{color:'#ffcf3f'}}>741741</a>, or dial <a href="tel:211" style={{color:'#ffcf3f'}}>211</a> for local help.</p>
          <button onClick={()=>window.location.reload()} style={{background:'#f5b301',color:'#171200',border:0,borderRadius:999,padding:'12px 22px',fontWeight:900,cursor:'pointer'}}>Reload the building</button>
        </main>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode><ErrorBoundary><App/></ErrorBoundary></React.StrictMode>
);

// Loading screen (Charles brand art) fades itself out; remove once app mounts.
requestAnimationFrame(()=>setTimeout(()=>document.getElementById('boot')?.remove(), 900));
