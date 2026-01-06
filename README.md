A real-time location tracking application built using Node.js, Express, Socket.IO, and Leaflet.

## Features
- Real-time device location updates
- Multiple device tracking
- Live marker updates on map
- Automatic cleanup on device disconnect
- Works best on mobile devices with GPS

## Tech Stack
- Node.js
- Express
- Socket.IO
- Leaflet
- EJS

## How it Works
- Client sends location using browser Geolocation API
- Server broadcasts location via Socket.IO
- Clients update markers on Leaflet map
