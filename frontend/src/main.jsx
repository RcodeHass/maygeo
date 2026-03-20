import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

const API_URL = "http://192.168.1.70:3000";

window.onload = () => {
  document.getElementById("logo").src = API_URL + "/uploads/1773932118467.png";
};
