import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import Root from "./Root";
import './i18n';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <Root />
)
// Web应用不需要splash页面控制