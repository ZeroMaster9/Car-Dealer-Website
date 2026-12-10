# Zero Motors

**Live site:** [Check the link here 🔗](https://zeromaster9.github.io/Car-Dealer-Website/)

A dealership website for MG cars in Egypt, built with plain HTML, CSS and JavaScript. No framework, no build step, no server.

**Portfolio demo.** Zero Motors is a made-up dealership built to show the build. It is not affiliated with MG, and nothing on it books a car, sends a message or creates an account: the forms and the sign-in save to the browser only, so do not enter real contact details or a password you use elsewhere.

The site is a shopfront: the whole MG range with prices, a model page for each car, a price and instalment calculator, a reservation flow with accounts, test drive requests and a service booking form.

## Pages

| Page | What it does |
| --- | --- |
| `index.html` | Home: rotating hero, the line-up, the flagship block, offers, showrooms and the common questions |
| `view-our-cars.html` | The line-up with filters (body, fuel, budget), sorting, a side-by-side compare of up to three cars, the price calculator and reservations |
| `model.html?m=mg7` | One model: figures, starting price, an instalment estimate, the rest of the range |
| `offers.html` | Instalment estimate for any model, how the finance works, trade-in |
| `service.html` | The workshop menu and a service booking form |
| `locations.html` | Three showrooms with hours, maps and a test drive shortcut |
| `about-us.html` | The dealership, the numbers, the questions |
| `contact-us.html` | Validated contact form with a reference number |
| `sign-up.html` | Create an account or sign in |
| `account.html` | Profile, reservations, requests |

`zero-motors-home-page.html` is a redirect to `index.html`, kept so old links still work.

## Prices and figures

The starting prices, engines, power and torque are the published MG Egypt figures for December 2026, in EGP. Paint premiums, the registration estimate and the documentation fee are the site's own assumptions, and the calculator says so. Finance figures are an estimate from the down payment, the term and the rate you type in, not a bank offer.

## What is stored, and where

There is no server. Accounts, reservations, test drive requests, service bookings and contact messages live in the browser's `localStorage`, so they are not shared between devices and nothing reaches a real showroom. Passwords are hashed with SHA-256 and a random salt before they are saved, which is fine for a demo and not real security. To take real bookings you would add a backend and move the functions in `js/app.js` (`Zero.signUp`, `Zero.reserve`, `Zero.saveMessage`) to API calls.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

then visit http://localhost:8000. It also works on GitHub Pages. Fonts load from Google Fonts.

## Structure

```
index.html                  Home
view-our-cars.html          Line-up, filters, compare, calculator, reservations
model.html                  Model page, driven by ?m=<id>
offers.html                 Finance estimate and offers
service.html                Service menu and booking form
locations.html              Showrooms
about-us.html               About and FAQ
contact-us.html             Contact form
sign-up.html                Create account / sign in
account.html                Profile and reservations
css/styles.css              All styling
js/data.js                  Models, paint, fees, showrooms, services, offers, FAQ
js/app.js                   Shared code: header, footer, accounts, reservations, helpers
js/*.js                     One file per page
Images/models/              One picture per model
```

To add a car, add an entry to `js/data.js` and drop its picture in `Images/models/`.

## License

MIT. See `LICENSE`.
