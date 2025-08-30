import React, { useState, useMemo } from 'react';

function App() {
  const [sayac, setSayac] = useState(0);
  const [goster, setGoster] = useState(true);

  const agirSonuc = useMemo(() => {
    console.log("Ağır işlem çalıştı...");
    let toplam = 0;
    for (let i = 0; i < 100000000; i++) {
      toplam += i;
    }
    return toplam;
  }, [sayac]);

  return (
    <div>
      <h2>Sayac: {sayac}</h2>
      <button onClick={() => setSayac(sayac + 1)}>Sayaç Arttır</button>
      <button onClick={() => setGoster(!goster)}>Gösteri Değiştir</button>

      {goster && <p>Hesaplanan değer: {agirSonuc}</p>}
    </div>
  );
}

export default App;

// useMemo(() => {...}, [sayac]):

// sayac değiştiğinde hesaplamayı yeniden yapar

// sayac değişmediyse, önceki sonucu kullanır

// Böylece goster state’i değişse bile ağır işlem tekrar çalışmaz