class PaginaRelatorios extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <link rel="stylesheet" href="/public/relatorios.css" />
      <section class="relatorios-container">
        <header>
          <h1>Relatórios</h1>
        </header>

        <section class="graficos">
          <div class="card">
            <h2>Receita por Período</h2>
            <div class="grafico-placeholder"><canvas id="revenueChart"></canvas></div>
          </div>

          <div class="card">
            <h2>Crescimento de Público</h2>
            <div class="grafico-placeholder"><canvas id="audienceChart"></canvas></div>
          </div>

          <div class="card">
            <h2>Participação por Localização</h2>
            <div class="grafico-placeholder"><canvas id="locationChart"></canvas></div>
          </div>
        </section>

        <footer>
          <button class="export-btn">Exportar PDF</button>
          <button class="export-btn">Exportar CSV</button>
        </footer>
      </section>
    `;
  }
}

customElements.define('pagina-relatorios', PaginaRelatorios);
