# Room homepage

Solution to the [Frontend Mentor “Room homepage”](https://www.frontendmentor.io/challenges/room-homepage-BtdBY_ENq) challenge, built with React and Tailwind CSS.

![Design preview for the Room homepage challenge](./preview.jpg)

## Links

- Live site: [Room Homepage Site](https://room-homepage-blue.vercel.app)
- Solution: [Frontend Mentor](https://www.frontendmentor.io/solutions/room-homepage-nHCX-6Vn1Z)

## The challenge

Users should be able to:

- View the optimal layout depending on their device’s screen size
- See hover states for all interactive elements
- Navigate the slider with mouse/trackpad or keyboard

## Features

- Responsive layout for mobile, tablet and desktop, with CSS Grid on large screens.
- Hero slider driven by a data file, with arrow-key navigation.
- Mobile menu with animated open/close, overlay and `Esc` to close.
- Client-side routing between five pages.
- Visible hover and keyboard focus states.
- Semantic HTML, descriptive image alternative text and `aria-live` slide updates.

## Routes

| Route | Page |
|---|---|
| `/` | Home: hero slider and about section |
| `/shop` | Product grid (sample products) |
| `/about` | Story and values |
| `/contact` | Contact form (no backend) |
| `*` | Page not found |

Products, prices, the e-mail address and the About copy are placeholders created for this project.

## Built with

- React
- Vite
- React Router
- Tailwind CSS v4

## Getting started

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

When deploying to Netlify, `public/_redirects` makes every route fall back to `index.html`. Other hosts need an equivalent setting.

## Project structure

```text
src/
├── assets/images/
├── components/
│   ├── ArrowIcon/
│   ├── ArrowLink/
│   ├── Header/
│   ├── HeroSlider/
│   ├── Layout/
│   └── PageHero/
├── data/
│   ├── products.js
│   └── slides.js
├── pages/
│   ├── About/
│   ├── Contact/
│   ├── Home/
│   ├── NotFound/
│   └── Shop/
├── App.jsx
├── index.css
└── main.jsx
```

## Progress

- [x] Project setup
- [x] Header and mobile menu
- [x] Hero slider
- [x] About section
- [x] Desktop layout
- [x] Hover and focus states
- [x] Keyboard navigation
- [x] Routes and extra pages
- [x] Deploy

## What I learned

- Keeping the slides in a data file leaves the component responsible only for rendering the current slide.
- `<picture>` swaps the mobile and desktop images without JavaScript.
- Inline SVG with `currentColor` lets icons follow the text color on hover.
- `clamp()` keeps spacing proportional between breakpoints.
- `NavLink` marks the current page, and `aria-current` is added automatically.

## Acknowledgments

- [Frontend Mentor](https://www.frontendmentor.io/) for the challenge and design assets.
