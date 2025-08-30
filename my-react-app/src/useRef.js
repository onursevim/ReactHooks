import React, { useRef, useState, useEffect } from 'react';

//render sayısı değişse bile render tetiklenmez
function RenderSayaci() {
  const [sayac, setSayac] = useState(0);
  const renderSayisi = useRef(0);

  useEffect(() => {
    renderSayisi.current += 1;
  });

  return (
    <div>
      <p>Sayaç: {sayac}</p>
      <p>Render Sayısı: {renderSayisi.current}</p>
      <button onClick={() => setSayac(sayac + 1)}>Arttır</button>
    </div>
  );
}

export default RenderSayaci;
