import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import Routes from './Routes';
import './index.css';

if (typeof window !== 'undefined' && window.location.pathname.endsWith('.html')) {
  const cleanPathname =
    window.location.pathname === '/index.html'
      ? '/'
      : window.location.pathname.slice(0, -5) || '/';
  window.history.replaceState(
    null,
    '',
    `${cleanPathname}${window.location.search}${window.location.hash}`
  );
}

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <Routes />
      </BrowserRouter>
    </StrictMode>
  );
}
