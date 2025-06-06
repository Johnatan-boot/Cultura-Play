class PaginaTransmissoes extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="transmissoes-container">
        <header class="transmissoes-header">
          <h1>Transmissões Ativas</h1>
          <button class="btn-nova-transmissao" aria-label="Iniciar nova transmissão">+ Nova Transmissão</button>
        </header>

        <div class="lista-transmissao">
          <div class="card-transmissao" tabindex="0">
            <h2>Show ao Vivo - Banda X</h2>
            <p>Status: <span class="status-ativa">Ativa</span></p>
            <p>Duração: 01:23:45</p>
            <p>Audiência: 350 espectadores</p>
            <div class="acoes-transmissao">
              <button>Ver Player</button>
              <button>Encerrar</button>
            </div>
          </div>

          <div class="card-transmissao" tabindex="0">
            <h2>Workshop de Dança</h2>
            <p>Status: <span class="status-programada">Programada</span></p>
            <p>Início: 30/05/2025 19:00</p>
            <p>Audiência prevista: 150 espectadores</p>
            <div class="acoes-transmissao">
              <button>Ver Player</button>
              <button>Cancelar</button>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}

customElements.define('pagina-transmissoes', PaginaTransmissoes);
