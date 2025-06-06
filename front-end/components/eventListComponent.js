class EventListComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.events = [];
  }

  connectedCallback() {
    this.fetchEvents();
  }

  async fetchEvents() {
    try {
      const response = await fetch('http://localhost:3000/eventos');
      if (!response.ok) throw new Error(`Erro HTTP: ${response.status}`);

      const data = await response.json();
      this.events = data;
      this.render();
    } catch (error) {
      console.error('Erro ao carregar eventos:', error);
      this.renderError();
    }
  }

  renderError() {
    this.shadowRoot.innerHTML = `<p style="color:red;">Erro ao carregar eventos.</p>`;
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        .event-list {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
        }
      </style>
      <div class="event-list"></div>
    `;

    const container = this.shadowRoot.querySelector('.event-list');
    container.innerHTML = '';

    this.events.forEach(eventData => {
      const card = document.createElement('event-card-component');
      card.event = eventData;

      card.addEventListener('view-event', e => this.dispatchEvent(new CustomEvent('view-event', { detail: e.detail, bubbles: true })));
      card.addEventListener('edit-event', e => this.dispatchEvent(new CustomEvent('edit-event', { detail: e.detail, bubbles: true })));
      card.addEventListener('report-event', e => this.dispatchEvent(new CustomEvent('report-event', { detail: e.detail, bubbles: true })));

      container.appendChild(card);
    });
  }
}

customElements.define('event-list-component', EventListComponent);
