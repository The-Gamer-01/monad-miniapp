import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// 确保在生产环境中禁用严格模式，以避免组件重复挂载
const StrictModeWrapper = import.meta.env.PROD 
  ? React.Fragment
  : React.StrictMode;

createRoot(document.getElementById('root')!).render(
  <StrictModeWrapper>
    <App />
  </StrictModeWrapper>,
)
