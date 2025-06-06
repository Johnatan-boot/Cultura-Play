class NotificacaoDropdown extends HTMLElement {
  constructor() {
    super();
    this.open = false;
    this.notificacoes = [
      { id: 1, texto: "Novo evento criado" },
      { id: 2, texto: "Participante confirmado" },
      { id: 3, texto: "Receita atualizada" },
    ];
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
    this.shadowRoot
      .querySelector('.notificacao-botao')
      .addEventListener('click', () => this.toggleDropdown());

    // Fecha dropdown ao clicar fora
    document.addEventListener('click', (e) => {
      if (!this.contains(e.target) && this.open) {
        this.closeDropdown();
      }
    });
  }

  toggleDropdown() {
    this.open = !this.open;
    this.updateDropdown();
  }

  closeDropdown() {
    this.open = false;
    this.updateDropdown();
  }

  updateDropdown() {
    const dropdown = this.shadowRoot.querySelector('.notificacao-lista');
    if (this.open) {
      dropdown.style.display = 'block';
      this.shadowRoot.querySelector('.badge').style.display = 'none';
    } else {
      dropdown.style.display = 'none';
      this.shadowRoot.querySelector('.badge').style.display = this.notificacoes.length ? 'inline-block' : 'none';
    }
  }

  render() {
    const style = `
      <style>
        :host {
          position: relative;
          display: inline-block;
          font-family: Arial, sans-serif;
          user-select: none;
        }
        .notificacao-botao {
          background: transparent;
          border: none;
          cursor: pointer;
          position: relative;
          font-size: 1.5rem;
          color: var(--primary, #6b4423);
        }
        .badge {
          position: absolute;
          top: 2px;
          right: 2px;
          background: red;
          color: white;
          border-radius: 50%;
          padding: 2px 6px;
          font-size: 0.7rem;
          font-weight: bold;
          display: ${this.notificacoes.length ? 'inline-block' : 'none'};
        }
        .notificacao-lista {
          display: none;
          position: absolute;
          right: 0;
          top: 130%;
          background: white;
          border: 1px solid #ccc;
          border-radius: 6px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
          width: 250px;
          max-height: 300px;
          overflow-y: auto;
          z-index: 1000;
        }
        .notificacao-lista::-webkit-scrollbar {
          width: 6px;
        }
        .notificacao-lista::-webkit-scrollbar-thumb {
          background-color: rgba(107, 68, 35, 0.5);
          border-radius: 3px;
        }
        .notificacao-item {
          padding: 10px 15px;
          border-bottom: 1px solid #eee;
          font-size: 0.9rem;
          color: #333;
          cursor: default;
        }
        .notificacao-item:last-child {
          border-bottom: none;
        }
        .notificacao-item:hover {
          background-color: #f5f5f5;
        }
      </style>
    `;

    const notificacoesHTML = this.notificacoes.length
      ? this.notificacoes
          .map(
            (not) => `<div class="notificacao-item" tabindex="0">${not.texto}</div>`
          )
          .join('')
      : `<div class="notificacao-item" tabindex="0">Nenhuma notificação</div>`;

    this.shadowRoot.innerHTML = `
      ${style}
      <button class="notificacao-botao" aria-haspopup="true" aria-expanded="${this.open}" aria-label="Notificações">
        🔔
        <span class="badge">${this.notificacoes.length}</span>
      </button>
      <div class="notificacao-lista" role="menu" aria-label="Lista de notificações">
        ${notificacoesHTML}
      </div>
    `;
  }
}

customElements.define('notificacao-dropdown', NotificacaoDropdown);
