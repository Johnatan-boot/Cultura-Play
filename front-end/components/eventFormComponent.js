class EventForm extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });

        this.shadowRoot.innerHTML = `
            <div id="eventoModal" class="modal">
                <span class="close-btn" id="closeModal">&times;</span>
                <h2>Criar Evento</h2>
                <form id="eventForm">
                    <input type="text" id="titleInput" placeholder="Título do evento" required>
                    <textarea id="descriptionInput" placeholder="Descrição"></textarea>
                    <input type="date" id="dateInput" required>
                    <input type="text" id="locationInput" placeholder="Local" required>
                    <input type="file" id="imageInput">
                    <button type="submit">Adicionar Evento</button>
                </form>
                <p id="message"></p>
            </div>
        `;

        this.addEventListeners();
    }

    addEventListeners() {
        const modal = this.shadowRoot.getElementById("eventoModal");
        this.shadowRoot.getElementById("closeModal").addEventListener("click", () => modal.classList.remove("active"));

        const form = this.shadowRoot.getElementById("eventForm");
        const message = this.shadowRoot.getElementById("message");

        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            const evento = {
                title: this.shadowRoot.getElementById("titleInput").value.trim(),
                description: this.shadowRoot.getElementById("descriptionInput").value.trim(),
                date: this.shadowRoot.getElementById("dateInput").value,
                location: this.shadowRoot.getElementById("locationInput").value.trim()
            };

            try {
                const resposta = await fetch("http://localhost:3000/criar-evento", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(evento)
                });

                const data = await resposta.json();
                message.textContent = data.message;
                message.style.color = data.success ? "green" : "red";

                if (data.success) {
                    form.reset();
                    modal.classList.remove("active");
                    window.dispatchEvent(new Event("eventoCriado"));
                }
            } catch (error) {
                console.error("Erro ao criar evento:", error);
                message.textContent = "❌ Erro ao criar evento.";
                message.style.color = "red";
            }
        });
    }

    openModal() {
        this.shadowRoot.getElementById("eventoModal").classList.add("active");
    }
}

customElements.define("event-form-component", EventForm);
