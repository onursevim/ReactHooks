import React, { useState, useEffect } from 'react';

function KullaniciListesi() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        return response.json();
      })
      .then(data => setUsers(data))
  }, []);

  return (
    <div>
      <h2>Kullanıcı Listesi (GET)</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.name} — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default KullaniciListesi;