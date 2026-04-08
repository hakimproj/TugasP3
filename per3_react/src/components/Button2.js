import React, { useState } from 'react';

function Button2() {
  const [teks, setTeks] = useState('Tolong Klik Saya');

  const handleKlik = () => {
    setTeks(teks === 'Tolong Klik Saya' ? 'Sudah Diklik!' : 'Tolong Klik Saya');
  };

  return (
    <button onClick={handleKlik}>
      {teks}
    </button>
  );
}

export default Button2;