import React, { useState } from 'react';
import '../AgendaPage/agenda-page.css';

const monthNames = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
];

const staticEvents = [
  { date: "2025-07-12", title: "Festival de Inverno" },
  { date: "2025-07-20", title: "Workshop de Música" },
  { date: "2025-07-25", title: "Peça de Teatro" },
  { date: "2025-08-03", title: "Feira Literária" }
];

const AgendaPage = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const filteredEvents = staticEvents.filter(ev => {
    const [y, m] = ev.date.split("-").map(Number);
    return y === year && m === month + 1;
  });

  const generateCalendar = () => {
    let rows = [];
    let date = 1;

    for (let i = 0; i < 6; i++) {
      let cells = [];

      for (let j = 0; j < 7; j++) {
        if (i === 0 && j < firstDay) {
          cells.push(<td key={`empty-${j}`}></td>);
        } else if (date > daysInMonth) {
          cells.push(<td key={`empty-end-${j}`}></td>);
        } else {
          const formattedDate = `${year}-${(month + 1).toString().padStart(2, "0")}-${date.toString().padStart(2, "0")}`;
          cells.push(
            <td
              key={formattedDate}
              tabIndex="0"
              data-date={formattedDate}
            >
              {date}
            </td>
          );
          date++;
        }
      }

      rows.push(<tr key={i}>{cells}</tr>);
      if (date > daysInMonth) break;
    }

    return rows;
  };

  const prevMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(month - 1);
    setCurrentDate(newDate);
  };

  const nextMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(month + 1);
    setCurrentDate(newDate);
  };

  return (
    <section className="agenda-container">
      <header className="agenda-header">
        <button onClick={prevMonth} aria-label="Mês anterior">◀</button>
        <h2>{monthNames[month]} {year}</h2>
        <button onClick={nextMonth} aria-label="Próximo mês">▶</button>
      </header>

      <table className="agenda-calendar" aria-label="Calendário mensal">
        <thead>
          <tr>
            <th>Dom</th><th>Seg</th><th>Ter</th><th>Qua</th><th>Qui</th><th>Sex</th><th>Sáb</th>
          </tr>
        </thead>
        <tbody>
          {generateCalendar()}
        </tbody>
      </table>

      <section className="event-list">
        <h3>Eventos do mês</h3>
        <ul>
          {filteredEvents.length > 0 ? (
            filteredEvents.map((ev, i) => (
              <li key={i}>{ev.date}: {ev.title}</li>
            ))
          ) : (
            <li>Nenhum evento neste mês.</li>
          )}
        </ul>
      </section>
    </section>
  );
};

export default AgendaPage;
