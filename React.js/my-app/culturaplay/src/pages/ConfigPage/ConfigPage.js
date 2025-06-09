import React, { useState } from 'react';
import './config-page.css';

const ConfigPage = () => {
  const [formData, setFormData] = useState({
    nome: 'Ana',
    email: 'ana@example.com',
    senha: '',
    foto: null,
    notificacoes: {
      email: true,
      sms: false,
      push: true,
    },
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (name in formData.notificacoes) {
      setFormData({
        ...formData,
        notificacoes: {
          ...formData.notificacoes,
          [name]: checked,
        },
      });
    } else if (type === 'file') {
      setFormData({ ...formData, foto: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Dados salvos:', formData);
    alert('Alterações salvas com sucesso!');
  };

  return (
    <section className="config-container">
      <header>
        <h1>Configurações</h1>
      </header>

      <form className="config-form" onSubmit={handleSubmit}>
        <label>
          Nome:
          <input
            type="text"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </label>

        <label>
          Senha:
          <input
            type="password"
            name="senha"
            value={formData.senha}
            onChange={handleChange}
            placeholder="••••••••"
          />
        </label>

        <label>
          Foto de Perfil:
          <input
            type="file"
            name="foto"
            accept="image/*"
            onChange={handleChange}
          />
        </label>

        <fieldset>
          <legend>Preferências de Notificação</legend>
          <label>
            <input
              type="checkbox"
              name="email"
              checked={formData.notificacoes.email}
              onChange={handleChange}
            />
            E-mails
          </label>
          <label>
            <input
              type="checkbox"
              name="sms"
              checked={formData.notificacoes.sms}
              onChange={handleChange}
            />
            SMS
          </label>
          <label>
            <input
              type="checkbox"
              name="push"
              checked={formData.notificacoes.push}
              onChange={handleChange}
            />
            Notificações Push
          </label>
        </fieldset>

        <button type="submit">Salvar Alterações</button>
      </form>
    </section>
  );
};

export default ConfigPage;
