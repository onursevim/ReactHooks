import React from 'react';
import ReactDOM from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import Car from './props';
import SimpleForm from './useState';
import RenderSayaci from './useRef';
import Sayac from './useReducer';
import useFetch from './useFetch';
import KullaniciListesi from './getApi';
import YeniKullanici from './postApi';


const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
   <React.StrictMode>
    <KullaniciListesi />
    <YeniKullanici />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
