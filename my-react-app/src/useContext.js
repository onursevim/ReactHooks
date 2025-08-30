import React, { useContext, createContext } from 'react';


const KullaniciContext = createContext();

function KullaniciBilgisi() {

  const kullanici = useContext(KullaniciContext);
  return <h2>Hoş geldin, {kullanici}!</h2>;
}

function OrtaSeviyeBilesen() {
  return <KullaniciBilgisi />;
}

function App() {
  const kullaniciAdi = "Onur";

  return (

    <KullaniciContext.Provider value={kullaniciAdi}>
      <div>
        <h1>UseContext Örneği</h1>
        <OrtaSeviyeBilesen />
      </div>
    </KullaniciContext.Provider>
  );
}

export default App;
