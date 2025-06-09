import React, { useEffect, useState } from 'react';
import EventCard from './EventCard';

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [erro, setErro] = useState(null);

  const fetchEvents = () => {
    fetch('http://localhost:3000/eventos')
      .then(res => {
        if (!res.ok) throw new Error("Erro ao carregar eventos.");
        return res.json();
      })
      .then(setEvents)
      .catch(setErro);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  if (erro) return <p style={{ color: 'red' }}>Erro ao carregar eventos.</p>;

  return (
    <div style={styles.list}>
      {events.map(event => (
        <EventCard
          key={event._id}
          event={event}
          onView={(e) => alert(`Visualizando: ${e.title}`)}
          onEdit={fetchEvents}
          onDelete={fetchEvents}
        />
      ))}
    </div>
  );
};

const styles = {
  list: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1rem',
  },
};

export default EventList;
