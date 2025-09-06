import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppRoutes from "./AppRoutes.tsx";
import { BrowserRouter } from 'react-router-dom';
import React from 'react';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <React.StrictMode>
          <BrowserRouter>
              <AppRoutes />
          </BrowserRouter>
      </React.StrictMode>
  </StrictMode>,
)
