import React from 'react';
import ReactDOM from 'react-dom/client';
import {HashRouter} from "react-router-dom";
import '@fontsource/abril-fatface';
import '@fontsource/poppins/400';
import '@fontsource/poppins/400-italic';
import '@fontsource/poppins/500';
import '@fontsource/poppins/600';
import '@fontsource/poppins/700';
import '@fontsource/space-mono/400';
import '@fontsource/space-mono/700';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>,
  document.getElementById('root')
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
