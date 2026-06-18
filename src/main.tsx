import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { StatePersistenceProvider } from './lib/statePersistence';
import { SecurityProvider } from './lib/SecurityContext';
import { TelemetryProvider } from './lib/TelemetryDataService';
import { WindowManagerProvider } from './contexts/WindowManagerContext';
import ErrorBoundary from './components/ErrorBoundary';

window.addEventListener('error', (e) => {
  document.body.innerHTML += `<div style="position:fixed;top:0;left:0;z-index:9999;background:red;color:white;padding:20px;font-family:monospace;width:100%;">GLOBAL ERROR: ${e.message}</div>`;
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <StatePersistenceProvider>
        <SecurityProvider>
          <TelemetryProvider>
            <WindowManagerProvider>
              <ErrorBoundary>
                <App />
              </ErrorBoundary>
            </WindowManagerProvider>
          </TelemetryProvider>
        </SecurityProvider>
      </StatePersistenceProvider>
    </BrowserRouter>
  </StrictMode>,
);
