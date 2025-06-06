class MainDashboard extends HTMLElement {
  constructor() {
    super();
    this.state = {
      eventosAtivos: 0,
      participantes: 0,
      receita: 0,
      notificacoes: [
        { id: 1, texto: "Novo evento criado" },
        { id: 2, texto: "Participante confirmado" },
        { id: 3, texto: "Receita atualizada" },
      ],
      sidebarOpen: true,
      loading: true,
    };
  }

  connectedCallback() {
    this.render();
    this.initEvents();
    this.simulateDataLoading();
  }

  render() {
    this.innerHTML = `
      <style>
        /* (Seu CSS existente + ajustes para responsividade e loading spinner) */

        .dashboard-container {
          display: flex;
          width: 100%;
          min-height: 100vh;
        }

        .sidebar {
          position: relative;
          background: var(--primary);
          color: white;
          padding: 2rem 1rem;
          width: 220px;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          transition: transform 0.3s ease;
          transform: translateX(${this.state.sidebarOpen ? "0" : "-100%"});
          z-index: 10;
        }

        .sidebar h2 {
          font-size: 1.5rem;
        }

        .sidebar ul {
          list-style: none;
          padding-left: 0;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .sidebar a {
          color: white;
          text-decoration: none;
          font-weight: 500;
        }

        .sidebar a.active, .sidebar a:hover {
          background-color: var(--secondary);
          color: var(--text);
          padding: 0.3rem 0.5rem;
          border-radius: var(--radius);
          transition: background-color 0.3s ease, color 0.3s ease;
        }

        .toggle-sidebar-btn {
          display: none;
          position: fixed;
          top: 15px;
          left: 15px;
          background: var(--primary);
          border: none;
          color: white;
          font-size: 1.5rem;
          padding: 0.3rem 0.6rem;
          border-radius: var(--radius);
          cursor: pointer;
          z-index: 20;
        }

        @media (max-width: 768px) {
          .toggle-sidebar-btn {
            display: block;
          }
        }

        .dashboard-content {
          flex-grow: 1;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
        }

        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .dashboard-header h1 {
          font-size: 1.75rem;
          flex-grow: 1;
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 1rem;
          position: relative;
        }

        .user-info img {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          object-fit: cover;
          cursor: pointer;
        }

        .dashboard-widgets {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .card {
          background: var(--secondary);
          border-radius: var(--radius);
          padding: 1.5rem;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
          flex: 1;
          min-width: 200px;
          opacity: 1;
          position: relative;
          overflow: hidden;
        }

        .card-number {
          font-size: 2.5rem;
          font-weight: bold;
          margin-top: 0.5rem;
          color: var(--primary);
        }

        .dashboard-footer {
          display: flex;
          justify-content: flex-end;
          margin-top: 2rem;
          padding-top: 1rem;
          border-top: 1px solid #e0e0e0;
        }

        .logout-btn {
          background-color: var(--primary);
          color: white;
          border: none;
          border-radius: var(--radius);
          padding: 0.6rem 1.2rem;
          font-size: 1rem;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }

        .logout-btn:hover {
          background-color: #3e1f1f;
        }

        /* Loading spinner */
        .spinner {
          border: 4px solid #f3f3f3;
          border-top: 4px solid var(--primary);
          border-radius: 50%;
          width: 24px;
          height: 24px;
          animation: spin 1s linear infinite;
          display: inline-block;
          vertical-align: middle;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

      </style>

      <button class="toggle-sidebar-btn" aria-label="Toggle sidebar">☰</button>

      <section class="dashboard-container">
        <aside class="sidebar" role="navigation" aria-label="Menu lateral">
          <h2>CulturaPlay</h2>
          <nav>
            <ul>
              <li><a href="#" class="active">🎤 Eventos</a></li>
              <li><a href="#">📅 Agenda</a></li>
              <li><a href="#">📈 Relatórios</a></li>
              <li><a href="#">⚙️ Configurações</a></li>
            </ul>
          </nav>
        </aside>

        <main class="dashboard-content" role="main">
          <header class="dashboard-header">
            <h1>Painel do Produtor</h1>
            <div class="user-info" tabindex="0" aria-label="Informações do usuário">
              <span>Bem-vindo, Ana</span>
              <img src="${location.origin}/assets/img/user-avatar.jpg" alt="Usuário Ana" />
              <notificacao-dropdown></notificacao-dropdown>
            </div>
          </header>

          <section class="dashboard-widgets" aria-live="polite" aria-atomic="true">
            <div class="card" aria-label="Eventos Ativos">
              <span>🎫 Eventos Ativos</span>
              <div class="card-number" id="eventosAtivos">${this.state.loading ? `<span class="spinner"></span>` : 0}</div>
            </div>
            <div class="card" aria-label="Participantes">
              <span>👥 Participantes</span>
              <div class="card-number" id="participantes">${this.state.loading ? `<span class="spinner"></span>` : 0}</div>
            </div>
            <div class="card" aria-label="Receita">
              <span>💰 Receita</span>
              <div class="card-number" id="receita">${this.state.loading ? `<span class="spinner"></span>` : 'R$ 0'}</div>
            </div>
          </section>

          <footer class="dashboard-footer">
            <button class="logout-btn" id="logoutBtn">Sair</button>
          </footer>
        </main>
      </section>
    `;
  }

  initEvents() {
    this.querySelector('.toggle-sidebar-btn').addEventListener('click', () => {
      this.state.sidebarOpen = !this.state.sidebarOpen;
      this.updateSidebar();
    });

    this.querySelector('#logoutBtn').addEventListener('click', () => {
      sessionStorage.clear();
      localStorage.clear();
      alert('Você saiu do sistema.');
      location.href = 'index.html';
    });
  }

  updateSidebar() {
    const sidebar = this.querySelector('.sidebar');
    sidebar.style.transform = this.state.sidebarOpen ? 'translateX(0)' : 'translateX(-100%)';
  }

  simulateDataLoading() {
    // Simula um delay para carregar dados, depois atualiza cards com animação
    setTimeout(() => {
      this.state.eventosAtivos = 8;
      this.state.participantes = 420;
      this.state.receita = 12500;
      this.state.loading = false;
      this.animateCount('eventosAtivos', this.state.eventosAtivos);
      this.animateCount('participantes', this.state.participantes);
      this.animateCount('receita', this.state.receita, true);
    }, 2000);
  }

  animateCount(id, finalValue, isCurrency = false) {
    const el = this.querySelector(`#${id}`);
    if (!el) return;

    let start = 0;
    const duration = 1500; // 1.5 segundos
    const stepTime = 30;
    const steps = duration / stepTime;
    let currentStep = 0;

    const increment = finalValue / steps;

    const formatValue = (val) => {
      if (isCurrency) {
        return `R$ ${val.toFixed(2).replace('.', ',')}`;
      }
      return Math.floor(val);
    };

    const counter = setInterval(() => {
      currentStep++;
      start += increment;

      if (currentStep >= steps) {
        clearInterval(counter);
        el.textContent = isCurrency ? `R$ ${finalValue.toFixed(2).replace('.', ',')}` : finalValue;
      } else {
        el.textContent = formatValue(start);
      }
    }, stepTime);
  }
}

customElements.define('main-dashboard', MainDashboard);
