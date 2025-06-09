import React from 'react';
import EventList from '../../components/EventList.js';

const PaginaEventos = () => {
  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h2>Eventos</h2>
        <button onClick={() => window.location.href = '/views/create-event.html'} style={styles.button}>
          Criar Novo Evento
        </button>
      </div>
      <EventList />
    </div>
  );
};

const styles = {
  page: {
    padding: '2rem',
    backgroundColor: '#f9f9f9',
    minHeight: '100vh',
    fontFamily: 'Segoe UI, sans-serif',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
  },
  button: {
    padding: '0.5rem 1rem',
    backgroundColor: '#6e4f3a',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};

export default PaginaEventos;
