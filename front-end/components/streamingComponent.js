class MainStreaming extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="streaming-wrapper">
        <div class="streaming-player">
          <video controls poster="assets/img/stream-preview.jpg">
            <source src="assets/video/sample.mp4" type="video/mp4">
            Seu navegador não suporta o elemento de vídeo.
          </video>
        </div>
        <div class="streaming-info">
          <h1 class="streaming-title">Show ao Vivo: Banda Cultura</h1>
          <p class="streaming-description">
            Acompanhe a transmissão ao vivo da banda Cultura diretamente do palco do Festival Luz & Som.
          </p>
          <div class="chat-box">
            <h2>Chat ao Vivo</h2>
            <div class="chat-messages">
              <p><strong>Lucas:</strong> Incrível a qualidade do som 🔥</p>
              <p><strong>Mariana:</strong> Essa banda é demais! 👏</p>
            </div>
            <input type="text" placeholder="Escreva sua mensagem..." />
          </div>
        </div>
      </section>
    `;
  }
}
customElements.define('main-streaming', MainStreaming);
