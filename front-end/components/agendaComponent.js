class PaginaAgenda extends HTMLElement {
  constructor() {
    super();
    this.currentDate = new Date();
  }

  connectedCallback() {
    this.render();
    this.attachListeners();
  }

  render() {
    const monthNames = [
      "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
      "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ];

    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();

    this.innerHTML = `
      <link rel="stylesheet" href="/public/agenda.css" />
      <section class="agenda-container">
        <header class="agenda-header">
          <button id="prevMonth" aria-label="Mês anterior">◀</button>
          <h2>${monthNames[month]} ${year}</h2>
          <button id="nextMonth" aria-label="Próximo mês">▶</button>
        </header>

        <table class="agenda-calendar" aria-label="Calendário mensal">
          <thead>
            <tr>
              <th>Dom</th><th>Seg</th><th>Ter</th><th>Qua</th><th>Qui</th><th>Sex</th><th>Sáb</th>
            </tr>
          </thead>
          <tbody id="calendarBody"></tbody>
        </table>

        <section class="event-list">
          <h3>Eventos do mês</h3>
          <ul id="eventList"></ul>
        </section>
      </section>
    `;

    this.generateCalendar();
    this.renderEvents();
  }

  generateCalendar() {
    const calendarBody = this.querySelector("#calendarBody");
    calendarBody.innerHTML = "";

    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();

    // Primeiro dia do mês (0=domingo)
    const firstDay = new Date(year, month, 1).getDay();
    // Total de dias do mês
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let date = 1;
    for (let i = 0; i < 6; i++) { // 6 semanas possíveis
      let row = document.createElement("tr");

      for (let j = 0; j < 7; j++) {
        let cell = document.createElement("td");
        if (i === 0 && j < firstDay) {
          // Células vazias antes do primeiro dia
          cell.textContent = "";
        } else if (date > daysInMonth) {
          // Células vazias após o último dia
          cell.textContent = "";
        } else {
          cell.textContent = date;
          cell.setAttribute("tabindex", "0");
          cell.dataset.date = `${year}-${(month+1).toString().padStart(2,"0")}-${date.toString().padStart(2,"0")}`;
          date++;
        }
        row.appendChild(cell);
      }

      calendarBody.appendChild(row);

      if (date > daysInMonth) break;
    }
  }

  renderEvents() {
    // Exemplo de eventos estáticos para demonstração
    const events = [
      { date: "2025-07-12", title: "Festival de Inverno" },
      { date: "2025-07-20", title: "Workshop de Música" },
      { date: "2025-07-25", title: "Peça de Teatro" },
      { date: "2025-08-03", title: "Feira Literária" }
    ];

    const eventList = this.querySelector("#eventList");
    eventList.innerHTML = "";

    const currentYear = this.currentDate.getFullYear();
    const currentMonth = this.currentDate.getMonth() + 1;

    const filteredEvents = events.filter(ev => {
      const [y,m] = ev.date.split("-").map(Number);
      return y === currentYear && m === currentMonth;
    });

    if (filteredEvents.length === 0) {
      eventList.innerHTML = "<li>Nenhum evento neste mês.</li>";
      return;
    }

    filteredEvents.forEach(ev => {
      const li = document.createElement("li");
      li.textContent = `${ev.date}: ${ev.title}`;
      eventList.appendChild(li);
    });
  }

  attachListeners() {
    this.querySelector("#prevMonth").addEventListener("click", () => {
      this.currentDate.setMonth(this.currentDate.getMonth() - 1);
      this.render();
    });

    this.querySelector("#nextMonth").addEventListener("click", () => {
      this.currentDate.setMonth(this.currentDate.getMonth() + 1);
      this.render();
    });
  }
}

customElements.define('pagina-agenda', PaginaAgenda);
