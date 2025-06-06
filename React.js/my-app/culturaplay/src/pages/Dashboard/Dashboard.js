/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useState } from 'react';
import userAvatar from '../../assets/img/user-avatar.jpg'; 
import './Dashboard.css';

// ✅ Hook personalizado para animação de contagem
function useAnimateCount(valor, isCurrency = false) {
  const [display, setDisplay] = useState(isCurrency ? 'R$ 0,00' : 0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = valor / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      start += increment;
      if (currentStep >= steps) {
        clearInterval(interval);
        setDisplay(isCurrency ? `R$ ${valor.toFixed(2).replace('.', ',')}` : valor);
      } else {
        setDisplay(isCurrency ? `R$ ${start.toFixed(2).replace('.', ',')}` : Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, [valor, isCurrency]);

  return display;
}

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);
  const [dados, setDados] = useState({ eventosAtivos: 0, participantes: 0, receita: 0 });

  useEffect(() => {
    setTimeout(() => {
      setDados({ eventosAtivos: 8, participantes: 420, receita: 12500 });
      setLoading(false);
    }, 2000);
  }, []);

  // ✅ Usa o hook personalizado
  const eventosAtivosDisplay = useAnimateCount(dados.eventosAtivos);
  const participantesDisplay = useAnimateCount(dados.participantes);
  const receitaDisplay = useAnimateCount(dados.receita, true);

  return (
    <div className="dashboard-container">
      {!sidebarOpen && (
      <button className="toggle-sidebar-btn" onClick={() => setSidebarOpen(true)}>
        ☰
      </button>
    )}


      <aside className="sidebar" style={{ transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)' }}>
        <h2>CulturaPlay</h2>
        <nav>
          <ul>
            <li><a href="#" className="active">🎤 Eventos</a></li>
            <li><a href="#">📅 Agenda</a></li>
            <li><a href="#">📈 Relatórios</a></li>
            <li><a href="#">⚙️ Configurações</a></li>
          </ul>
        </nav>
      </aside>

      <main className="dashboard-content">
        <header className="dashboard-header">
          <h1>Painel do Produtor</h1>
          <div className="user-info">
            <span>Bem-vindo, Ana</span>
            <img src={userAvatar} alt="Usuário Ana" />
          </div>
        </header>

        <section className="dashboard-widgets">
          <div className="card">
            <span>🎫 Eventos Ativos</span>
            <div className="card-number">
              {loading ? <span className="spinner"></span> : eventosAtivosDisplay}
            </div>
          </div>
          <div className="card">
            <span>👥 Participantes</span>
            <div className="card-number">
              {loading ? <span className="spinner"></span> : participantesDisplay}
            </div>
          </div>
          <div className="card">
            <span>💰 Receita</span>
            <div className="card-number">
              {loading ? <span className="spinner"></span> : receitaDisplay}
            </div>
          </div>
        </section>

        <footer className="dashboard-footer">
          <button className="logout-btn" onClick={() => {
            sessionStorage.clear();
            localStorage.clear();
            alert('Você saiu do sistema.');
            window.location.href = '/index.html';
          }}>Sair</button>
        </footer>
      </main>
    </div>
  );
};

export default Dashboard;
