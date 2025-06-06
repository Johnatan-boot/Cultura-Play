class PaginaLocalizacoes extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <link rel="stylesheet" href="/public/localizacoes.css" />
      <section class="localizacoes-container">
        <header>
          <h1>Localizações</h1>
          <button class="botao-criar" onclick="alert('Funcionalidade de cadastro futura')">+ Adicionar Novo Local</button>
        </header>

        <div class="lista-localizacoes">
          <div class="card-localizacao" tabindex="0">
            <strong>Teatro Municipal</strong>
            <span>Endereço: Rua das Flores, 123 - São Paulo</span>
            <span>Capacidade: 800 pessoas</span>
            <div id="map" style="height: 600px;"></div>

          </div>

          <div class="card-localizacao" tabindex="0">
            <strong>Centro de Convenções Recife</strong>
            <span>Endereço: Av. Boa Viagem, 456 - Recife</span>
            <span>Capacidade: 1200 pessoas</span>
            <div id="map2" style="height: 600px;"></div>

          </div>

          <!-- Pode adicionar mais cards aqui -->
        </div>
      </section>
    `;
  }
}

customElements.define('pagina-localizacoes', PaginaLocalizacoes);
