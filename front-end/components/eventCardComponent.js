class EventCardComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.events = [];
  }

  async fetchEvents() {
    try {
      const response = await fetch("http://localhost:3000/eventos");
      if (!response.ok) throw new Error(`Erro HTTP: ${response.status}`);

      const data = await response.json();
      this.events = data;
      this.render();
    } catch (error) {
      console.error("❌ Erro ao carregar eventos:", error);
    }
  }

  set event(data) {
    this._event = data;
    this.render();
  }

  render() {
    if (!this._event) return;

    this.shadowRoot.innerHTML = `
      <style>
        .card {
          border: 1px solid #ddd;
          border-radius: 8px;
          overflow: hidden;
          width: 300px;
          box-shadow: 0 2px 5px rgba(0,0,0,0.1);
          font-family: sans-serif;
        }
        .card img {
          width: 100%;
          height: 180px;
          object-fit: cover;
          display: block;
        }
        .card-content {
          padding: 16px;
        }
        .card-title {
          font-size: 1.2rem;
          margin: 0 0 8px 0;
        }
      </style>
      <div class="card">
        <img src="/assets/img/arte.jpg" alt="Imagem do evento ${this._event.title}" />
        <div class="card-content">
          <h3 class="card-title">${this._event.title}</h3>
          <p>${this._event.description}</p>
          <button class="view-button">Ver Detalhes</button>
          <button class="edit-button">Editar Evento</button>
          <button class="delete-button">Excluir Evento</button>
        </div>
      </div>
    `;

    // Adicionar eventos aos botões
    this.shadowRoot.querySelector(".view-button").addEventListener("click", () => this.verDetalhes());
    this.shadowRoot.querySelector(".edit-button").addEventListener("click", () => this.editarEvento());
    this.shadowRoot.querySelector(".delete-button").addEventListener("click", () => this.excluirEvento());
  }

  verDetalhes() {
    console.log("📌 Detalhes do evento:", this._event);
  }

editarEvento() {
  const eventId = this._event._id;
  console.log("📝 ID do evento para edição:", eventId); // 🔥 Teste no console

  if (!eventId) {
    console.error("❌ ID do evento não encontrado.");
    return;
  }

  fetch(`http://localhost:3000/eventos/${eventId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: prompt("Novo título:", this._event.title),
      description: prompt("Nova descrição:", this._event.description),
    }),
  })
    .then(response => response.json())
    .then(() => {
      alert("✅ Evento atualizado com sucesso!");
      window.location.reload();
    })
    .catch(error => console.error("❌ Erro ao atualizar evento:", error));
}


  excluirEvento() {
  const eventId = this._event._id;
  console.log("🗑️ ID do evento para exclusão:", eventId); // 🔥 Verifique no console

  if (!eventId) {
    console.error("❌ ID do evento não encontrado.");
    return;
  }

  if (confirm(`⚠️ Tem certeza que deseja excluir o evento "${this._event.title}"?`)) {
    fetch(`http://localhost:3000/eventos/${eventId}`, { method: "DELETE" })
      .then(response => response.json())
      .then(() => {
        alert("✅ Evento excluído com sucesso!");
        window.location.reload();
      })
      .catch(error => console.error("❌ Erro ao excluir evento:", error));
  }
}

}

customElements.define("event-card-component", EventCardComponent);
