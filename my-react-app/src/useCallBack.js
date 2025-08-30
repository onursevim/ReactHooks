import React, { useState, useCallback } from 'react';

function Buton({ onTikla }) {
  console.log("Buton bileşeni render oldu");
  return <button onClick={onTikla}>Tıkla</button>;
}

function App() {
  const [sayac, setSayac] = useState(0);
  const [goster, setGoster] = useState(true);

  // butonaTikla fonksiyonunu sadece sayac değiştiğinde yeniden oluşturur, onun dışındaki render'larda aynı referansı korur.
  const butonaTikla = useCallback(() => {
    console.log("Butona tıklandı!");
  }, [sayac]);

  return (
    <div>
      <h2>Sayaç: {sayac}</h2>
      <button onClick={() => setSayac(sayac + 1)}>Sayaç Arttır</button>
      <button onClick={() => setGoster(!goster)}>Gösteri Değiştir</button>
      <Buton onTikla={butonaTikla} />
    </div>
  );
}

export default App;
