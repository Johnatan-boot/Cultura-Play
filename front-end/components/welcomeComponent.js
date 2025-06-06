class MainWelcome extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        .container {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          padding: 2rem;
          max-width: 960px;
          margin: 0 auto;
          text-align: center;
        }

        h1 {
          margin: 0.5rem 0;
        }

        p {
          margin-bottom: 1rem;
          color: #555;
        }

        form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          max-width: 400px;
          margin: 0 auto;
        }

        input {
          padding: 0.75rem;
          border: 1px solid #ccc;
          border-radius: 8px;
          font-size: 1rem;
        }

      

        .error-message {
          color: red;
          font-size: 0.9rem;
        }

      /* Remove a regra global para img que força max-width: 100% */
        img {
          /* opcional: você pode remover essas regras ou ajustar se quiser */
          /* max-width: none; */
          height: auto;
          display: block;
          margin: 0 auto;
        }

        /* Corrigido: ponto antes do seletor */
        .img__container__form {
          /* Sem definir height fixo, para manter o tamanho natural da imagem */
          animation: fadeSlideIn 0.8s ease-in-out both;
          /* opcional: definir width para controlar tamanho, ou deixar natural */
          max-width: 400px; /* ou qualquer tamanho que desejar */
          width: auto;
        }

        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }


        @media (min-width: 768px) {
          .container {
            grid-template-columns: 1fr 1fr;
            align-items: center;
            text-align: left;
          }

          form {
            align-items: stretch;
          }

          h1 {
            font-size: 2rem;
          }
        }
      </style>

      <section class="container">
        <div>
          <h1 style="font-size: 1.8rem; margin-bottom: 0.5rem;">🎭 CulturaPlay</h1>
          <h1>Login - CulturaPlay</h1>
          <p>Integre tecnologia e cultura com streaming de eventos e gestão artística.</p>

          <form id="loginForm">
            <input type="text" id="username" placeholder="Usuário" required />
            <input type="password" id="password" placeholder="Senha" required />
            <div class="btn-group">
              <button type="submit" class="btn-primary">Sign Up</button>
              <button type="submit" class="btn-outline">Log In</button>
            </div>
            <p id="loginError" class="error-message"></p>
          </form>
        </div>

        <div>
          <img class="img__container__form" src="https://img.freepik.com/fotos-gratis/musico-tocando-baixo_23-2151051579.jpg?ga=GA1.1.1546139049.1747847520&semt=ais_hybrid&w=740" alt="Músico tocando baixo" />
        </div>
      </section>
    `;
  }
}
customElements.define("main-welcome", MainWelcome);
