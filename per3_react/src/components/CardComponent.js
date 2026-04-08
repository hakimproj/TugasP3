import React from 'react';

function CardComponent({ judul, deskripsi }) {
  return (
    <div style={styles.card}>
      <h2 style={styles.judul}>{judul}</h2>
      <p style={styles.deskripsi}>{deskripsi}</p>
    </div>
  );
}

const styles = {
  card: {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '16px',
    margin: '10px',
    width: '250px',
    boxShadow: '2px 2px 8px rgba(0,0,0,0.1)'
  },
  judul: {
    fontSize: '18px',
    fontWeight: 'bold'
  },
  deskripsi: {
    fontSize: '14px',
    color: '#555'
  }
};

export default CardComponent;