import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // <-- import BrowserRouter
import App from './App.jsx';
import './App.css';

function Root() {
  useEffect(() => {
    const targetNode = document.getElementById('root');
    if (!targetNode) return;

    const observer = new MutationObserver((mutationsList) => {
      mutationsList.forEach((mutation) => {
        if (mutation.type === 'childList') {
          console.log('Child nodes changed:', mutation);
        }
      });
    });

    observer.observe(targetNode, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  return (
    <BrowserRouter> {/* <-- Wrap App in BrowserRouter */}
      <App />
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
