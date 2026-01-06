const socket = io();

if (navigator.geolocation) {
  navigator.geolocation.watchPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      socket.emit("send-location", { latitude, longitude });
    },
    (error) => console.log(error),
    {
      enableHighAccuracy: true,
      timeout: 25000,
      maximumAge: 0,
    }
  );
}

const map = L.map("map").setView([0, 10], 10);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "World Map",
}).addTo(map);

const markers = {};
let firstFix = true;

socket.on("receive-location", (data) => {
  const { id, latitude, longitude } = data;

  if (firstFix) {
    map.setView([latitude, longitude], 15);
    firstFix = false;
  } else {
    map.panTo([latitude, longitude]);
  }

  const offset = (Math.random() - 0.5) * 0.0005;

  const lat = latitude + offset;
  const lng = longitude + offset;

  if (markers[id]) {
    markers[id].setLatLng([lat, lng]);
  } else {
    markers[id] = L.marker([lat, lng]).addTo(map);
  }
});

socket.on("user-disconnect", (id) => {
  if (markers[id]) {
    map.removeLayer(markers[id]);
    delete markers[id];
  }
});
