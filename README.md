# My Express Product Filter

Un proiect mic realizat cu Node.js și Express care permite filtrarea, sortarea și căutarea produselor dintr-un fișier JSON.

---

# Funcționalități

- Filtrare produse după preț (`min_price` și `max_price`)
- Sortare produse după categorie
- Numărare produse pe categorie
- Căutare produse după nume, highlight sau producător
- Interfață web simplă servită prin `index.html` și `main-page.html`

---

# Structura proiectului
/ (root)
├─ server.js # Server Express
├─ index.html # Pagina de intrare
├─ main-page.html # Pagina principală cu UI
├─ products.json # Fișier cu toate produsele
├─ products-to-be-shown.json # Fișier generat cu produsele filtrate
├─ node_modules/ # Pachete instalate
├─ package.json
├─ package-lock.json

---

# Instalare și rulare

git clone https://github.com/Evgen123459817624/StudiuIndividualNr2
cd my-express-project
npm install
npm start
acceseasă: http://localhost:3000


---

# Tehnologii folosite

Node.js
Express.js
HTML / CSS / JS (frontend simplu)
