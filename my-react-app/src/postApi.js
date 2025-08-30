import React, { useState } from 'react';
import axios from 'axios';

function YeniKullanici() {
  const [name, setName] = useState('');
  const [sonuc, setSonuc] = useState(null);
  const [hata, setHata] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setHata('');
    setSonuc(null);

    try {
      const response = await axios.post(
        'https://jsonplaceholder.typicode.com/posts',
        {
          title: name,
          body: 'Bu bir örnek POST isteği',
          userId: 1
        },
        {
          headers: {
            'Content-Type': 'application/json; charset=UTF-8'
          }
        }
      );

      setSonuc(response.data);
    } catch (err) {
      setHata('Gönderim sırasında bir hata oluştu: ' + err.message);
    }
  };

  return (
    <div>
      <h2>Yeni Kullanıcı Oluştur (Axios - POST)</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Kullanıcı adı"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <button type="submit">Gönder</button>
      </form>

      {hata && <p style={{ color: 'red' }}>{hata}</p>}
      {sonuc && (
        <div>
          <h3>İstek Başarılı</h3>
          <pre>{JSON.stringify(sonuc, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default YeniKullanici;
