import React, { useState } from 'react';
import '../CreateEvent/create-event.css'; // Certifique-se de que o CSS esteja correto
import '../PaginaEventos/Pagina-eventos.css'; // Estilos globais de eventos, se necessário

const CreateEvent = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    imageFile: null,
  });

  const [message, setMessage] = useState('');
  const [messageColor, setMessageColor] = useState('');

  const handleChange = (e) => {
    const { id, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { title, description, date, location, imageFile } = formData;

    if (!title || !description || !date || !location) {
      alert('Preencha todos os campos obrigatórios.');
      return;
    }

    let imageUrl = '';
    if (imageFile) {
      imageUrl = `https://seuarmazenamento.com/event_images/${Date.now()}_${imageFile.name}`;
    }

    const evento = {
      title,
      description,
      date,
      location,
      imageUrl,
      createdAt: new Date(),
    };

    try {
      const res = await fetch('http://localhost:3000/criar-evento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(evento),
      });

      const data = await res.json();
      setMessage(data.message);
      setMessageColor(data.success ? 'green' : 'red');

      if (data.success) {
        setFormData({
          title: '',
          description: '',
          date: '',
          location: '',
          imageFile: null,
        });
      }
    } catch (err) {
      console.error('Erro ao criar evento:', err);
      setMessage('❌ Erro ao criar evento.');
      setMessageColor('red');
    }
  };

  return (
    <div className="event-form-container">
      <h2>Criar Novo Evento</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Título do Evento</label>
        <input
          type="text"
          id="title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label htmlFor="description">Descrição</label>
        <textarea
          id="description"
          rows="4"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <label htmlFor="date">Data e Hora</label>
        <input
          type="datetime-local"
          id="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label htmlFor="location">Local</label>
        <input
          type="text"
          id="location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <label htmlFor="image">Imagem de Capa</label>
        <input
          type="file"
          id="imageFile"
          accept="image/*"
          onChange={handleChange}
        />

        <button type="submit">Criar Evento</button>

        {message && (
          <p style={{ color: messageColor, marginTop: '1rem' }}>{message}</p>
        )}
      </form>
    </div>
  );
};

export default CreateEvent;
