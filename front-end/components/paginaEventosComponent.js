class PaginaEventosComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          padding: 2rem;
          background-color: #f9f9f9;
          min-height: 100vh;
          font-family: 'Segoe UI', sans-serif;
        }

        h2 {
          margin-bottom: 1rem;
          color: #2c3e50;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        button.add-btn {
          padding: 0.5rem 1rem;
          background-color: #6e4f3a;
          color: #fff;
          border: none;
          border-radius: 6px;
          cursor: pointer;
        }

        button.add-btn:hover {
          background-color: #563d2d;
        }
      </style>
      <div class="header">
        <h2>Eventos</h2>
        <button class="add-btn" onclick="window.location.href='/views/create-event.html'">
        Criar Novo Evento
      </button>

      </div>
      <event-list-component></event-list-component>
    `;

   

    const eventList = this.shadowRoot.querySelector('event-list-component');

    eventList.addEventListener('view-event', e => {
      alert(`Visualizando evento: ${e.detail.title}`);
    });

    eventList.addEventListener('edit-event', e => {
      alert(`Editando evento: ${e.detail.title}`);
    });

    eventList.addEventListener('report-event', e => {
      alert(`Gerando relatório para: ${e.detail.title}`);
    });
  }
}

customElements.define('pagina-eventos', PaginaEventosComponent);
