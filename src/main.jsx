import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import './styles/page.css';
import './styles/sacve-replica.css';
import App from './App';

const container = document.getElementById('root');
const root = createRoot(container);
flushSync(() => {
  root.render(<App />);
});
