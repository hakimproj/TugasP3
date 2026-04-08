import React, { useState } from 'react';
import CardComponent from '../components/CardComponent';
import Button2 from '../components/Button2';

function HalamanUtama() {
  const [pesanAktif, setPesanAktif] = useState('Belum ada pesan');

  return (
    <div style={{ padding: '20px' }}>
      <h1>Halaman Utama</h1>

      <CardComponent
        judul="Card Pertama"
        deskripsi="Ini adalah deskripsi card pertama"
      />
    
      <Button2 />

      <div style={{ marginTop: '20px' }}>
        <p>Pesan: {pesanAktif}</p>
        <button onClick={() => setPesanAktif('Halo dari Komponen 3!')}>
          Kirim Pesan
        </button>
        <button onClick={() => setPesanAktif('Belum ada pesan')} style={{ marginLeft: '10px' }}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default HalamanUtama;