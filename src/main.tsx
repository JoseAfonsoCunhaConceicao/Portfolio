import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/base.css';
import { App } from './App';
import { assertCondition } from './core/assert';

const rootElement = document.getElementById('root');
assertCondition(rootElement !== null, 'Root element #root must exist in DOM');

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
