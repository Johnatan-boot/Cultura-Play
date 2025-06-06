// Dados fictícios de exemplo — substitua pelos dados do Firestore depois
const revenueData = {
  labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai'],
  datasets: [{
    label: 'Receita (R$)',
    data: [1200, 1900, 3000, 2200, 2800],
    backgroundColor: 'rgba(75, 192, 192, 0.6)',
    borderColor: 'rgba(75, 192, 192, 1)',
    borderWidth: 1
  }]
};

const audienceData = {
  labels: ['Evento A', 'Evento B', 'Evento C', 'Evento D'],
  datasets: [{
    label: 'Público',
    data: [150, 200, 180, 220],
    backgroundColor: 'rgba(255, 159, 64, 0.6)',
    borderColor: 'rgba(255, 159, 64, 1)',
    borderWidth: 1
  }]
};

const locationData = {
  labels: ['São Paulo', 'Rio', 'BH', 'Curitiba'],
  datasets: [{
    label: 'Eventos por Local',
    data: [12, 9, 5, 8],
    backgroundColor: [
      'rgba(255, 99, 132, 0.6)',
      'rgba(54, 162, 235, 0.6)',
      'rgba(255, 206, 86, 0.6)',
      'rgba(75, 192, 192, 0.6)'
    ]
  }]
};

// Criar os gráficos
window.addEventListener('DOMContentLoaded', () => {
  new Chart(document.getElementById('revenueChart'), {
    type: 'bar',
    data: revenueData,
    options: { responsive: true }
  });

  new Chart(document.getElementById('audienceChart'), {
    type: 'line',
    data: audienceData,
    options: { responsive: true }
  });

  new Chart(document.getElementById('locationChart'), {
    type: 'doughnut',
    data: locationData,
    options: { responsive: true }
  });
});
