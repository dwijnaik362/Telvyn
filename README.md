# TELVYN — Forged in Silence

A premium dark-mode e-commerce storefront for luxury silent goods, featuring a custom product configurator, a Web Audio API synthesizer, and a FastAPI + SQLite backend registry.

---

## ✨ Features

### Frontend
- **Dark luxury design** — deep obsidian palette, gold accents, glassmorphism cards
- **8-product catalog** — filterable by category with live search and sorting
- **Product detail modals** — specs, reviews, star ratings, and add-to-cart
- **Custom Forge configurator** — build a bespoke keyboard or chef's knife with live pricing and material previews
- **4-step checkout wizard** — cart review → shipping → payment → receipt
- **Web Audio API synthesizer** — procedurally generated sounds for key clicks, forge hammer strikes, and navigation ticks
- **Cursor glow & scroll-reveal** — ambient radial glow follows the pointer; sections animate in on scroll
- **Offline-first resilience** — all features work without the backend via `localStorage` fallback

### Backend
- **FastAPI** REST API with automatic OpenAPI/Swagger docs at `/docs`
- **SQLite** persistent database seeded with the full product catalog on first run
- **Endpoints** for loading products, submitting reviews (with live rating recalculation), and recording orders
- **CORS open** — works seamlessly with the HTML file served locally or via any dev server

---

## 🗂️ Project Structure

```
telvyn-boutique/
├── index.html            # Full HTML markup — layout, modals, checkout wizard
├── styles.css            # All styling — design tokens, animations, responsive layouts
├── app.js                # State management, API layer, synth engine, UI logic
├── telvyn.db             # SQLite database (auto-created on first server run)
│
├── assets/               # AI-generated product & hero images
│   ├── hero_banner.png
│   ├── keyboard.png
│   ├── knife.png
│   ├── headphones.png
│   ├── watch.png
│   ├── bag.png
│   ├── mouse.png
│   ├── panel.png
│   └── pencil.png
│
└── backend/
    ├── main.py           # FastAPI app — routes, CORS, startup seeder
    ├── models.py         # SQLAlchemy ORM models (products, reviews, orders)
    ├── database.py       # SQLite engine & session factory
    └── requirements.txt  # Python dependencies
```

---

## 🛍️ Product Catalog

| Product | Category | Price |
|---|---|---|
| Stealth Mechanical Keyboard | Keyboards | $349 |
| Whisper Chef Knife | Cutlery | $279 |
| Void Planar Headphones | Audio | $699 |
| Silent Chrono Timepiece | Timepieces | $1,250 |
| Onyx Leather Keeper Bag | Leather | $450 |
| Stealth Silent Mouse | Gear | $189 |
| Acoustic Sanctuary Panel | Acoustics | $120 |
| Titanium Artisan Pencil | Writing | $145 |

---

## 🚀 Getting Started

### Option A — Frontend Only (no backend needed)

Just open `index.html` directly in your browser. The app runs entirely on `localStorage` — you can browse, configure, review, and checkout without any server.

### Option B — With FastAPI Backend (persistent database)

**1. Install Python dependencies:**
```bash
cd telvyn-boutique/backend
pip install -r requirements.txt
```

**2. Start the server:**
```bash
python -m uvicorn main:app --host 127.0.0.1 --port 8000
```

**3. Open the storefront:**

Open `index.html` in your browser. The frontend auto-detects the backend on load and switches from localStorage mode to live database mode — no configuration needed.

**4. Explore the API (optional):**

Navigate to [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs) for the interactive Swagger UI.

---

## 🔌 API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/products` | Returns full catalog with specs and reviews |
| `POST` | `/api/products/{id}/reviews` | Submits a new review; recalculates average rating |
| `POST` | `/api/orders` | Records a checkout order; returns receipt |
| `GET` | `/api/orders/{id}` | Retrieves a stored order receipt by ID |

**Example — submit a review:**
```bash
curl -X POST http://127.0.0.1:8000/api/products/kb-001/reviews \
  -H "Content-Type: application/json" \
  -d '{"name": "Alex R.", "rating": 5, "comment": "Absolutely silent perfection."}'
```

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 (semantic) |
| Styling | Vanilla CSS (custom properties, grid, flexbox) |
| Logic | Vanilla JavaScript (ES2022, async/await) |
| Audio | Web Audio API (procedural synthesis) |
| Backend | Python 3.10 · FastAPI 0.110 · Uvicorn 0.28 |
| Database | SQLite via SQLAlchemy 2.0 |
| Validation | Pydantic 2.6 |
| Fonts | Google Fonts — Cormorant Garamond, Inter |
| Icons | Font Awesome 6 |

---

## 📋 Requirements

- **Frontend:** Any modern browser (Chrome, Firefox, Edge, Safari)
- **Backend:** Python 3.9+, packages listed in `backend/requirements.txt`
