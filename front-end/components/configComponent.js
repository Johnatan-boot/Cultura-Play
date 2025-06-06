class PaginaConfiguracoes extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <link rel="stylesheet" href="/public/config.css" />
      <section class="config-container">
        <header>
          <h1>Configurações</h1>
        </header>

        <form class="config-form">
          <label>
            Nome:
            <input type="text" value="Ana" />
          </label>

          <label>
            Email:
            <input type="email" value="ana@example.com" />
          </label>

          <label>
            Senha:
            <input type="password" placeholder="••••••••" />
          </label>

          <label>
            Foto de Perfil:
            <input type="file" accept="image/*" />
          </label>

          <fieldset>
            <legend>Preferências de Notificação</legend>
            <label><input type="checkbox" checked /> E-mails</label>
            <label><input type="checkbox" /> SMS</label>
            <label><input type="checkbox" checked /> Notificações Push</label>
          </fieldset>

          <button type="submit">Salvar Alterações</button>
        </form>
      </section>
    `;
  }
}

customElements.define('pagina-configuracoes', PaginaConfiguracoes);
