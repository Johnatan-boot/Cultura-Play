// Coordenadas iniciais do Brasil
const map = L.map('map').setView([-14.2350, -51.9253], 4); // Centro do Brasil

// Mapa base (OpenStreetMap)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// 🔄 Exemplo de dados estáticos de localizações — substitua por dados do Firebase depois
const eventLocations = [
  { name: "Festival de Música", coords: [-23.55052, -46.633308], cidade: "São Paulo" },
  { name: "Teatro BH", coords: [-19.8157, -43.9542], cidade: "Belo Horizonte" },
  { name: "Rio Evento", coords: [-22.9068, -43.1729], cidade: "Rio de Janeiro" }
];

// Adiciona marcadores
eventLocations.forEach(event => {
  L.marker(event.coords)
    .addTo(map)
    .bindPopup(`<strong>${event.name}</strong><br>${event.cidade}`);
});





// Coordenadas iniciais do Brasil
const map2 = L.map('map2').setView([-14.2350, -51.9253], 4); // Centro do Brasil

// Mapa base (OpenStreetMap)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map2);

// 🔄 Exemplo de dados estáticos de localizações — substitua por dados do Firebase depois
const eventLocations2 = [
  { name: "Festival de Música", coords: [-23.55052, -46.633308], cidade: "São Paulo" },
  { name: "Teatro BH", coords: [-19.8157, -43.9542], cidade: "Belo Horizonte" },
  { name: "Rio Evento", coords: [-22.9068, -43.1729], cidade: "Rio de Janeiro" }
];

// Adiciona marcadores
eventLocations2.forEach(event => {
  L.marker(event.coords)
    .addTo(map2)
    .bindPopup(`<strong>${event.name}</strong><br>${event.cidade}`);
});
