import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/global.css' // Bootstrap 4.4.1
import './styles/font-awesome.css' // Font Awesome 4.7.0
import './styles/custom.css' // Custom Theme Styles

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
