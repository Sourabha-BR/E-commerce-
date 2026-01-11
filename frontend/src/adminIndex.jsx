import React from 'react';
import { createRoot } from 'react-dom/client';
import AdminApp from './AdminApp.jsx';

const container = document.getElementById('admin-root');
const root = createRoot(container);
root.render(<AdminApp />);
