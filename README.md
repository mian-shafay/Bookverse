# 📚 Bookverse — Online Bookstore

> A fully static online bookstore built with HTML, CSS, and vanilla JavaScript as an ICT course project.

---

## 📸 Screenshots

<table>
  <tr>
    <td align="center">
      <img src="screenshots/catalog.png" width="380"/><br/>
      <b>📖 Book Catalog</b>
    </td>
    <td align="center">
      <img src="screenshots/categories.png" width="380"/><br/>
      <b>🗂️ Categories</b>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="screenshots/cart.png" width="380"/><br/>
      <b>🛒 Cart & Checkout</b>
    </td>
    <td align="center">
      <img src="screenshots/contact.png" width="380"/><br/>
      <b>📬 Contact Us</b>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="screenshots/login.png" width="380"/><br/>
      <b>🔐 Login</b>
    </td>
    <td align="center">
      <img src="screenshots/signup.png" width="380"/><br/>
      <b>📝 Sign Up</b>
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <img src="screenshots/about.png" width="380"/><br/>
      <b>ℹ️ About</b>
    </td>
  </tr>
</table>

---

## ✨ Features

- 🏠 **Home page** with featured books grid
- 📖 **Catalog** with category filter and sort controls
- 🗂️ **Categories** page for browsing by genre
- 📄 **Individual book detail pages** for all 10 books
- 🛒 **Shopping cart** with localStorage persistence — add, remove, and update quantities
- 💳 **Checkout form** with client-side validation
- 👤 **Login & Registration** pages
- 📬 **Contact** form
- ℹ️ **About** page
- 📱 Responsive design — works on desktop and mobile
- 🌙 Dark theme throughout

---

## 🗂️ Project Structure

```
Bookverse/
│
├── index.html              # Homepage (entry point)
│
├── pages/                  # All other HTML pages
│   ├── catalog.html        # Full book catalog with filter & sort
│   ├── categories.html     # Genre categories overview
│   ├── cart.html           # Shopping cart & checkout
│   ├── about.html          # About Bookverse
│   ├── contact.html        # Contact form
│   ├── login.html          # Login page
│   ├── reg.html            # Registration / Sign up page
│   ├── book1.html          # The Stars Between Us
│   ├── book2.html          # The Art of Focus
│   ├── book3.html          # Hidden Gardens
│   ├── book4.html          # Shadows Over Evermere
│   ├── book5.html          # Clockwork Garden
│   ├── book6.html          # Whispers of the Tides
│   ├── book7.html          # The Glass Atlas
│   ├── book8.html          # Ink & Ember
│   ├── book9.html          # City of Echoes
│   └── book10.html         # Beyond the Northern Lights
│
├── css/
│   ├── styles.css          # Main dark theme stylesheet
│   └── style2.css          # Auth pages stylesheet (login/register)
│
├── js/
│   └── cart.js             # Cart logic with localStorage
│
├── screenshots/            # UI screenshots
│
└── assets/
    └── images/             # Book cover images (jpg / webp / jfif)
```

---

## 📚 Books in the Catalog

| # | Title | Author | Genre | Price |
|---|-------|--------|-------|-------|
| 1 | The Stars Between Us | A. Nova | Sci-Fi | 1200 PKR |
| 2 | The Art of Focus | L. Rivers | Productivity | 1500 PKR |
| 3 | Hidden Gardens | M. Vale | Nature | 1800 PKR |
| 4 | Shadows Over Evermere | L. Thorne | Fantasy | 1350 PKR |
| 5 | Clockwork Garden | M. Vale | Steampunk | 1100 PKR |
| 6 | Whispers of the Tides | S. Marin | Literary | 950 PKR |
| 7 | The Glass Atlas | R. Hale | Adventure | 1250 PKR |
| 8 | Ink & Ember | T. Shaw | Historical | 1450 PKR |
| 9 | City of Echoes | N. Reed | Mystery | 1180 PKR |
| 10 | Beyond the Northern Lights | E. Kaas | Travel | 1020 PKR |

---

## 🛠️ Tech Stack

| Technology | Usage |
|------------|-------|
| HTML5 | Page structure and semantics |
| CSS3 | Styling, dark theme, responsive grid |
| JavaScript (ES6+) | Cart logic, localStorage, DOM manipulation |

> No frameworks, no build tools — pure vanilla web technologies.

---

## 🚀 How to Run

1. Clone the repository:
   ```bash
   git clone https://github.com/mian-shafay/Bookverse.git
   ```
2. Open `index.html` in any modern browser.

> ⚠️ **Note:** Because pages are organised into a `/pages/` subfolder, internal links (e.g. from `index.html` to `catalog.html`) will need to be prefixed with `pages/` when running locally, or you can serve the project with a simple local server:
> ```bash
> # Python 3
> python -m http.server 8000
> ```
> Then visit `http://localhost:8000`

---

## 👤 Author

**Muhammad Shafay**  
ICT Course Project · 2025

---

## 📄 License

This project is for educational purposes only.
