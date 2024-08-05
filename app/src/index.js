import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './components/dropdown-menus/dropdownmenus'
import BasicTextsArea from './components/basic_text_area/basictextsarea';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
    <BasicTextsArea /> 
  </React.StrictMode>
);

