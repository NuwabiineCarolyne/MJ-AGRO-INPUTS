# Mj Agro Inputs Website

A four-page business website for **Mj Agro Inputs**, an agricultural supplies shop in Kayabwe, Mpigi District, Uganda. It was built with plain HTML, CSS and JavaScript for the Web Development Practical Project Examination at Uganda Martyrs University (Semester I, 2026/2027).

| | |
|---|---|
| **Live website** | https://nuwabiinecarolyne.github.io/MJ-AGRO-INPUTS/ |
| **2-minute demo video** | https://youtu.be/JUN0HJHEfHg |

## About the client

Mj Agro Inputs supplies agricultural equipment, herbicides, pesticides and fungicides, seeds and fertilizers, and irrigation equipment to farmers in Kayabwe and the surrounding area. The shop is open every day, 7:00 am to 6:00 pm, and can be reached on WhatsApp at +256 700 142 073.

## The competitive edge

Many agro shops only sell products. Mj Agro Inputs stocks genuine products and also explains dosage, timing and safety. The website puts this edge first through its homepage headline, an "Advice you can trust" section, feature cards, repeated call-to-action buttons, and two interactive tools that give farmers a taste of the shop's advice.

## Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Hero, flyer, reasons to choose the shop, product categories, call to action |
| About Us | `about.html` | The shop's story, who it serves and its promise to farmers |
| Products | `products.html` | Filterable product catalogue, Crop Advisor, Dosage Calculator and FAQ |
| Contact | `contact.html` | Contact details, WhatsApp button and message form |

Every page shares the same header, navigation, footer and stylesheet, so any page can be reached from any other.

## Interactive features

All features are in `js/script.js`.

- **Crop Advisor:** choose maize, beans, vegetables or coffee and get recommended input types and a status label.
- **Dosage Calculator:** enter a field size in acres and a product type to get an estimated quantity. The rates are examples only, and the page tells users to confirm with the label or the shop.
- **Product filter:** show products by category (equipment, herbicides, pesticides, seeds and fertilizers, irrigation).
- **FAQ accordion:** one answer opens at a time.
- **Mobile menu:** a toggle button opens and closes the navigation on small screens.
- **"Ask about this" buttons:** open WhatsApp with the product name already in the message.

## Contact feature

GitHub Pages hosts static files only and cannot run server code. The contact form therefore checks the visitor's name, phone number and message with JavaScript, then opens WhatsApp with the message already written to the shop's number (+256 700 142 073). The message reaches the owner through WhatsApp.

## Technology

- HTML5, using semantic elements and descriptive `alt` text on images
- CSS3, in one shared stylesheet, using flexbox, grid, custom properties and media queries for phone and computer layouts
- Vanilla JavaScript, with no frameworks, libraries or templates

## Why GitHub Pages

GitHub Pages is free, gives a public web address, serves every page, image and script reliably, and updates automatically when the repository changes. Because the site is static, the contact feature uses WhatsApp instead of a server.

## Project structure

```
MJ-AGRO-INPUTS/
├── index.html
├── about.html
├── products.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── logo.png, favicon.png, apple-touch-icon.png
    ├── client.jpg, flyer.jpg, home.jpg, about.jpg
    └── product photos (seeds, grains, pesticides, tools, pumps and others)
```

## Running locally

1. Download or clone the repository.
2. Open `index.html` in any modern browser. No build step or installation is needed.

## Image credits

The shop photo, flyer and logo belong to the client. Some product photos are used for illustration only and come from third-party sites, including aegisagro.in, freepik.com, tractorkarvan.com, esaramsbiotech.com and nationalmaintenance.com. All rights remain with their owners.

## Author

**Nuwabiine Carolyne**
Registration number: 2026-B221-13356
Faculty of Education, Uganda Martyrs University

Web Development Practical Project Examination, 2026/2027.
