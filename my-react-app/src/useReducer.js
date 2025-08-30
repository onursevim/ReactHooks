import React, { useReducer } from 'react';

//useState ile 3-4 state varsa kod karmaşıklaşır.
//useReducer, bir reducer fonksiyonu ile tüm state değişimlerini merkezileştirir (Redux mantığıyla aynıdır ama local'de çalışır)

const initialState = {count:0};

function sayacReducer(state, action) {
  switch (action.type) {
    case 'ARTTIR':
      return { sayi: state.sayi + 1 };
    case 'AZALT':
      return { sayi: state.sayi - 1 };
    case 'SIFIRLA':
      return { sayi: 0 };
    default:
      return state;
  }
}

function Sayac() {

  const [state, dispatch] = useReducer(sayacReducer,initialState);

  return (
    <div>
      <h2>Sayı: {state.sayi}</h2>
      <button onClick={() => dispatch({ type: 'ARTTIR' })}>+ Arttır</button>
      <button onClick={() => dispatch({ type: 'AZALT' })}>- Azalt</button>
      <button onClick={() => dispatch({ type: 'SIFIRLA' })}>⟳ Sıfırla</button>
    </div>
  );
}

export default Sayac;
