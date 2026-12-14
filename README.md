# Nwaslek.tn
Static Sahel Metro trip planning prototype. Open `index.html` through a local HTTP server (VS Code Live Server works). Google Maps and fonts need internet access.

The map uses Google Maps JavaScript API only. Add a Maps JavaScript API key to `config.local.js` (`googleMapsKey`) and restrict it to the API and your HTTP referrers. The browser receives this key, so never commit the local config. The page reports a setup or loading error instead of switching to another map provider.

Station locations and route geometry are local reference data and remain approximate. Check official SNCFT information before relying on them for real journeys. Timetables and fares are not available yet.