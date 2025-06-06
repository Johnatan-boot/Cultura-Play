const form = document.getElementById('eventForm');
const message = document.getElementById('message');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value.trim();
    const description = document.getElementById('description').value.trim();
    const date = document.getElementById('date').value;
    const location = document.getElementById('location').value.trim();
    const imageFile = document.getElementById('image').files[0];

    if (!title || !description || !date || !location) {
        alert("Preencha todos os campos obrigatórios.");
        return;
    }

    try {
        let imageUrl = "";
        if (imageFile) {
            // O MongoDB não armazena arquivos nativamente, então use um serviço externo
            imageUrl = `https://seuarmazenamento.com/event_images/${Date.now()}_${imageFile.name}`;
        }

        const evento = {
            title,
            description,
            date,
            location,
            imageUrl,
            createdAt: new Date()
        };

        // 🚀 Enviar os dados para o backend via `fetch()`
        const resposta = await fetch("http://localhost:3000/criar-evento", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(evento)
        });

        const data = await resposta.json();
        message.textContent = data.message;
        message.classList.remove("hidden");
        message.style.color = data.success ? "green" : "red";

        if (data.success) {
            form.reset();
        }
    } catch (error) {
        console.error("Erro ao criar evento:", error);
        message.textContent = "❌ Erro ao criar evento.";
        message.classList.remove("hidden");
        message.style.color = "red";
    }
});
