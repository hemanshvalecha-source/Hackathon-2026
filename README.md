# Hackathon-2026

## VarshaKavach — Jabalpur Monsoon Shield

An interactive monsoon preparedness simulation built with Vite, React, Tailwind CSS, Lucide and Leaflet.

## Run and deploy

With Node.js 20 or later, run `npm ci` and `npm run dev` from this folder. To publish the app on a static host, run `npm run build` and serve the generated `dist` folder at the site root. No API credentials are required.

## Demo profiles

Choose **Login / Switch Role** and use either instant login. Sample credentials also work.

- Citizen: mobile `0000000000`, OTP `1234`.
- JMC officer: employee ID `JMC-DEMO-14`, either demo department, password `monsoon-demo`.

These are frontend demonstration profiles. Officer dispatch and drain coverage change the scenario only. Reports are stored in browser local storage, with image files saved in IndexedDB. Each device and site origin has its own practice history. Manual and voice descriptions, image uploads, and a local duplicate-file check are supported. Device location requires browser permission on HTTPS or localhost.

Infrastructure readings, ward assignments, pin locations, routes, broadcasts and shelters are scenarios. Photos uploaded by the user are shown on their reports. The included Unsplash images are labeled as references and the before/after comparison uses an illustration. The photo checker reads image dimensions and checks an exact-file hash against local history. It does not authenticate the hazard or validate EXIF GPS. Storm Mode pauses motion and swaps to a bundled schematic. The production service worker caches the app shell after an online visit.

## Image and helpline sources

- [Reference drain photograph by Matthew Larsen](https://unsplash.com/photos/storm-drain-on-wet-residential-street-Qvu7hcIpRRY).
- [Reference flooded street photograph by Dibakar Roy](https://unsplash.com/photos/a-street-flooded-with-water-and-people-walking-in-it-Wo3JyKy_Ne8).
- [Gwarighat photograph by Rattna16](https://commons.wikimedia.org/wiki/File:Gwarighat.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The site serves the resized Commons image and crops it in photo cards.
- [Jabalpur district administration helplines](https://jabalpur.nic.in/en/helpline/).

