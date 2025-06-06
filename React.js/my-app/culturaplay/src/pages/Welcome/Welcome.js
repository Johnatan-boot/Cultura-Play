import React, { useState } from 'react';
import './Welcome.css';

const Welcome = () => {
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const username = e.target.username.value.trim();
    const password = e.target.password.value.trim();

    if (!username || !password) {
      setError('Preencha todos os campos.');
      return;
    }

    // Aqui você pode integrar com a API
    setError('');
    console.log('Login:', { username, password });
  };

  return (
    <section className="welcome-container">
      <div>
        <h1 className="welcome-title">🎭 CulturaPlay</h1>
        <h1 className="welcome-subtitle">Login - CulturaPlay</h1>
        <p className="welcome-text">Integre tecnologia e cultura com streaming de eventos e gestão artística.</p>

        <form id="loginForm" onSubmit={handleSubmit}>
          <input type="text" id="username" name="username" placeholder="Usuário" required />
          <input type="password" id="password" name="password" placeholder="Senha" required />

          <div className="btn-group">
            <button type="submit" className="btn-primary">Sign Up</button>
            <button type="submit" className="btn-outline">Log In</button>
          </div>

          {error && <p className="error-message">{error}</p>}
        </form>
      </div>

      <div>
        <img
          className="img__container__form"
          src="https://img.freepik.com/fotos-gratis/musico-tocando-baixo_23-2151051579.jpg?ga=GA1.1.1546139049.1747847520&semt=ais_hybrid&w=740"
          alt="Músico tocando baixo"
        />
      </div>
    </section>
  );
};

export default Welcome;
