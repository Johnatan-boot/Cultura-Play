import React from 'react';

const EventCard = ({ event, onView, onEdit, onDelete }) => {
  const handleEdit = () => {
    const title = prompt("Novo título:", event.title);
    const description = prompt("Nova descrição:", event.description);

    if (title && description) {
      fetch(`http://localhost:3000/eventos/${event._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description }),
      })
        .then(res => res.json())
        .then(() => {
          alert("✅ Evento atualizado com sucesso!");
          onEdit(); // Atualiza a lista após edição
        })
        .catch(err => console.error("❌ Erro ao atualizar:", err));
    }
  };

  const handleDelete = () => {
    if (window.confirm(`⚠️ Deseja excluir "${event.title}"?`)) {
      fetch(`http://localhost:3000/eventos/${event._id}`, { method: 'DELETE' })
        .then(res => res.json())
        .then(() => {
          alert("✅ Evento excluído com sucesso!");
          onDelete(); // Atualiza a lista após exclusão
        })
        .catch(err => console.error("❌ Erro ao excluir:", err));
    }
  };

  return (
    <div style={styles.card}>
      <img src="/assets/img/arte.jpg" alt={event.title} style={styles.image} />
      <div style={styles.content}>
        <h3>{event.title}</h3>
        <p>{event.description}</p>
        <button onClick={() => onView(event)}>Ver Detalhes</button>
        <button onClick={handleEdit}>Editar Evento</button>
        <button onClick={handleDelete}>Excluir Evento</button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    width: '300px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    fontFamily: 'sans-serif',
  },
  image: {
    width: '100%',
    height: '180px',
    objectFit: 'cover',
  },
  content: {
    padding: '16px',
  },
};

export default EventCard;
