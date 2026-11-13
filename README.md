# Cypress Grill

A website for Cypress Grill, a Cajun restaurant: the full menu split into its own pages, catering, drinks, and ordering links where guests look first.

**Live:** [cypress-grill.vercel.app](https://cypress-grill.vercel.app)

![Cypress Grill](docs/preview.webp)

## What's on it

- **A page for every part of the menu:** brunch, starters, salads, Cajun plates, po'boys and lunch specials, each with its own address, so the restaurant can share a direct link to brunch or po'boys.
- **Catering:** separate pages for catering pickup and full catering service.
- **Drinks** and an **about** page.
- **Ordering in the top bar:** online ordering, delivery, gift cards and reservations sit in the navigation, where guests look first.

## Built with

Next.js 16 (App Router), React, TypeScript, CSS.

## Structure

```
app/
  page.tsx              home
  eat/<category>/       one route per menu category
  catering/             pickup and full-service catering
  drinks/  about/
components/
  Navbar.jsx  Hero.jsx  Footer.jsx
public/images/          food and venue photos
```

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
```

---

Built by [Muhammad Rayyan](https://rayyan-portfolio-xi.vercel.app).
