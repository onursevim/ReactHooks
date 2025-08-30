import React, { useState } from 'react';

function SimpleForm() {
  const [ad, setAd] = useState('');
  const [soyad, setSoyad] = useState('');
  const [kayitlar, setKayitlar] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault(); // Sayfanın yenilenmesini engeller
    const yeniKayit = { ad, soyad };
    setKayitlar([...kayitlar, yeniKayit]); //mevcut kayıtları ...kayitlar ile alır yanına yenikayiti alır ve set eder
    setAd('');     // Formu temizle
    setSoyad('');
  };

  return (
    <div>
      <h2>Basit Kayıt Formu</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Ad: </label>
          <input
            type="text"
            value={ad}
            onChange={(e) => setAd(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Soyad: </label>
          <input
            type="text"
            value={soyad}
            onChange={(e) => setSoyad(e.target.value)}
            required
          />
        </div>
        <button type="submit">Kaydet</button>
      </form>

      <h3>Kayıtlı Kullanıcılar:</h3>
      <ul>
        {kayitlar.map((kisi, index) => (
          <li key={index}>
            {kisi.ad} {kisi.soyad}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SimpleForm;
