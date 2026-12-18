document.addEventListener("DOMContentLoaded", () => {
    const coords = (listingData.geometry && listingData.geometry.coordinates && listingData.geometry.coordinates.length === 2)
        ? listingData.geometry.coordinates
        : [77.2090, 28.6139]; // Default fallback coordinates

    // GeoJSON mein [lng, lat] hota hai, Leaflet [lat, lng] leta hai
    const lat = coords[1];
    const lng = coords[0];

    const map = L.map("map").setView([lat, lng], 10);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    L.marker([lat, lng])
        .addTo(map)
        .bindPopup(`<h5>${listingData.title}</h5><p>Exact location provided after booking</p>`)
        .openPopup();
});
