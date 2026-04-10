// Data for the 22 ESA Member States and their National Agencies/HQs
const agencies = [
    { name: "FFG Aeronautics and Space Agency", country: "Austria", city: "Vienna", lat: 48.2082, lng: 16.3738 },
    { name: "Belgian Science Policy Office (BELSPO)", country: "Belgium", city: "Brussels", lat: 50.8503, lng: 4.3517 },
    { name: "Ministry of Transport / Czech Space Office", country: "Czech Republic", city: "Prague", lat: 50.0755, lng: 14.4378 },
    { name: "Danish Agency for Higher Education and Science", country: "Denmark", city: "Copenhagen", lat: 55.6761, lng: 12.5683 },
    { name: "Estonian Space Office", country: "Estonia", city: "Tallinn", lat: 59.4370, lng: 24.7536 },
    { name: "Business Finland / Space Committee", country: "Finland", city: "Helsinki", lat: 60.1699, lng: 24.9384 },
    { name: "CNES (National Centre for Space Studies)", country: "France", city: "Paris", lat: 48.8611, lng: 2.3486 },
    { name: "DLR (German Aerospace Center)", country: "Germany", city: "Cologne", lat: 50.8550, lng: 7.1235 },
    { name: "Hellenic Space Center", country: "Greece", city: "Athens", lat: 37.9838, lng: 23.7275 },
    { name: "Hungarian Space Office", country: "Hungary", city: "Budapest", lat: 47.4979, lng: 19.0402 },
    { name: "Enterprise Ireland (Space Desk)", country: "Ireland", city: "Dublin", lat: 53.3498, lng: -6.2603 },
    { name: "ASI (Italian Space Agency)", country: "Italy", city: "Rome", lat: 41.8611, lng: 12.6247 },
    { name: "Luxembourg Space Agency (LSA)", country: "Luxembourg", city: "Luxembourg City", lat: 49.6116, lng: 6.1319 },
    { name: "Netherlands Space Office (NSO)", country: "Netherlands", city: "The Hague", lat: 52.0705, lng: 4.3007 },
    { name: "Norwegian Space Agency (NOSA)", country: "Norway", city: "Oslo", lat: 59.9139, lng: 10.7522 },
    { name: "POLSA (Polish Space Agency)", country: "Poland", city: "Warsaw", lat: 52.2297, lng: 21.0122 },
    { name: "Portugal Space (PT Space)", country: "Portugal", city: "Lisbon", lat: 38.7223, lng: -9.1393 },
    { name: "ROSA (Romanian Space Agency)", country: "Romania", city: "Bucharest", lat: 44.4268, lng: 26.1025 },
    { name: "Spanish Space Agency (AEE)", country: "Spain", city: "Seville", lat: 37.3891, lng: -5.9845 },
    { name: "SNSA (Swedish National Space Agency)", country: "Sweden", city: "Solna", lat: 59.3626, lng: 17.9897 },
    { name: "Swiss Space Office", country: "Switzerland", city: "Bern", lat: 46.9480, lng: 7.4474 },
    { name: "UK Space Agency (UKSA)", country: "United Kingdom", city: "Swindon", lat: 51.5558, lng: -1.7812 }
];

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Leaflet Map (Centered on Europe)
    const map = L.map('map').setView([50.0, 10.0], 4);
    
    // Apple Maps typically resembles a clean, light styling.
    // Using CartoDB Positron for a minimalistic, glassy look.
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    }).addTo(map);

    const tableBody = document.getElementById('table-body');
    const markers = [];

    // 2. Populate Map & Table
    agencies.forEach((agency, index) => {
        // Add map marker
        const marker = L.marker([agency.lat, agency.lng]).addTo(map)
            .bindPopup(`<b>${agency.name}</b><br>${agency.city}, ${agency.country}`);
        
        markers.push(marker);

        // Add table row
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="hq-name">${agency.name}</td>
            <td><span class="country-badge">${agency.country}</span></td>
            <td>${agency.city}</td>
            <td class="coords-text">${agency.lat.toFixed(4)}, ${agency.lng.toFixed(4)}</td>
        `;

        // Interactive row hover
        tr.addEventListener('mouseenter', () => {
            marker.openPopup();
        });
        
        // Interactive row click (pan to marker)
        tr.addEventListener('click', () => {
            map.flyTo([agency.lat, agency.lng], 8, { duration: 1 });
            marker.openPopup();
        });

        tableBody.appendChild(tr);
    });
});
