/* The MG line-up sold at Zero Motors: one entry per model.
   Power, torque and starting prices follow the MG Egypt line-up as published in December 2026 (EGP). */
window.ZERO_MODELS = [
  {
    id: "mg-gt", name: "MG GT", body: "Sedan", fuel: "Petrol", engine: "1.5L Turbo",
    power: 170, torque: 275, seats: 5, price: 1175000, image: "Images/models/mg-gt.webp",
    tagline: "The compact sedan that starts the range.",
    blurb: "A turbocharged 1.5 in a compact four-door, with the equipment list of a car a size above it."
  },
  {
    id: "g50-plus", name: "G50 Plus", body: "MPV", fuel: "Petrol", engine: "1.5L Turbo",
    power: 170, seats: 7, price: 1325000, image: "Images/models/g50-plus.png",
    tagline: "Seven seats, one sensible price.",
    blurb: "A seven-seat MPV built for families and for work: three rows, a flat floor and sliding rear doors on the Plus."
  },
  {
    id: "mg-one", name: "MG One", body: "SUV", fuel: "Petrol", engine: "1.5L Turbo",
    power: 181, seats: 5, price: 1425000, image: "Images/models/mg-one.webp",
    tagline: "The compact SUV with the digital cabin.",
    blurb: "A compact SUV with a turbocharged 1.5, a wide screen across the dash and a driver-facing cockpit."
  },
  {
    id: "rx5-plus", name: "RX5 Plus", body: "SUV", fuel: "Petrol", engine: "1.5L Turbo",
    power: 171, torque: 275, seats: 5, price: 1500000, image: "Images/models/rx5-plus.webp",
    tagline: "The family SUV, sharpened.",
    blurb: "The RX5 with a bolder front end, a longer equipment list and the same 1.5 turbo drivetrain."
  },
  {
    id: "hs", name: "HS", body: "SUV", fuel: "Petrol", engine: "1.5L Turbo",
    power: 170, torque: 275, seats: 5, price: 1675000, image: "Images/models/hs.png",
    tagline: "The mid-size SUV with the long warranty.",
    blurb: "A mid-size SUV for the school run and the desert road on the same tank: turbocharged 1.5, generous cabin."
  },
  {
    id: "mg7", name: "MG7", body: "Sedan", fuel: "Petrol", engine: "1.5L Turbo",
    power: 185, torque: 300, seats: 5, price: 1775000, image: "Images/models/mg7.webp",
    tagline: "The fastback flagship.",
    blurb: "A fastback sedan with frameless doors, a triple screen across the dash and a 1.5 turbo under the long bonnet."
  },
  {
    id: "mg-rx9", name: "MG RX9", body: "SUV", fuel: "Hybrid", engine: "1.5T + 24.7 kWh",
    power: 295, torque: 390, seats: 7, price: 1989990, image: "Images/models/mg-rx9.webp",
    tagline: "Seven seats, hybrid power.",
    blurb: "The largest SUV in the range: three rows, a 24.7 kWh battery working with the turbo engine."
  },
  {
    id: "cyberster", name: "MG Cyberster", body: "Roadster", fuel: "Electric", engine: "Dual electric motor",
    power: 340, torque: 475, seats: 2, price: 2850000, image: "Images/models/cyberster.webp",
    tagline: "The electric roadster.",
    blurb: "Two seats, two electric motors and scissor doors. The halo car of the range, and the one people photograph."
  }
];

window.ZERO_PAINT = [
  { id: "solid", label: "Standard paint", cost: 0 },
  { id: "metallic", label: "Metallic paint", cost: 12000 },
  { id: "tricoat", label: "Tri-coat paint", cost: 18000 }
];

/* Fees used by the price calculator. Estimates, not a tax ruling. */
window.ZERO_FEES = { registration: 2500, documentation: 1500 };

window.ZERO_BRANCHES = [
  {
    name: "Sheraton", city: "Cairo", area: "Sheraton, Heliopolis",
    address: "Sheraton Al Matar, Cairo", phone: "00000",
    hours: "Sat–Thu 10:00–21:00 · Fri 14:00–21:00",
    map: "https://goo.gl/maps/vkxqvgUBnvs4s43k7", service: true
  },
  {
    name: "6th of October", city: "Giza", area: "6th of October City",
    address: "Central Axis, 6th of October City, Giza", phone: "00000",
    hours: "Sat–Thu 10:00–21:00 · Fri 14:00–21:00",
    map: "https://goo.gl/maps/NWZa1Ek6LxRiAWRx6", service: true
  },
  {
    name: "Madinaty", city: "New Cairo", area: "Madinaty, New Cairo",
    address: "Open Air Mall, Madinaty, New Cairo", phone: "00000",
    hours: "Sat–Thu 10:00–22:00 · Fri 14:00–22:00",
    map: "https://goo.gl/maps/otmE6QzQYfTnzuss5", service: false
  }
];

window.ZERO_SERVICES = [
  { id: "periodic", name: "Periodic maintenance", text: "Oil, filters and the checks on the MG service schedule, at the interval your car has reached." },
  { id: "brakes", name: "Brakes and suspension", text: "Pads, discs, fluid and a suspension check, with genuine MG parts." },
  { id: "ac", name: "Air conditioning", text: "Gas, cabin filter and a leak test before the summer." },
  { id: "diagnostics", name: "Diagnostics", text: "A full fault-code read on the MG diagnostic tool, with a written report." },
  { id: "body", name: "Body and paint", text: "Panel repair and paint matching in the branch workshop." },
  { id: "tyres", name: "Tyres and alignment", text: "Fitting, balancing and four-wheel alignment." }
];

window.ZERO_OFFERS = [
  { title: "Instalments up to 7 years", text: "Finance through our partner banks, with a down payment from 20%. We prepare the file with you at the showroom.", cta: "Estimate a payment", href: "offers.html" },
  { title: "Trade in your current car", text: "Bring the car and its papers to any showroom and we value it the same day, against any model in the range.", cta: "Book a valuation", href: "contact-us.html" },
  { title: "Test drive any model", text: "Thirty minutes on the road with the model you are considering, at the showroom nearest to you.", cta: "Book a test drive", href: "view-our-cars.html" }
];

window.ZERO_FAQ = [
  { q: "How do I reserve a car?", a: "Create an account, open the model you want and choose Reserve. Pick a showroom and a visit date, and the reservation is saved under your account with a reference number." },
  { q: "What does the price on the site include?", a: "The retail price of the car. The price calculator adds the paint you choose, the registration and plates estimate and the documentation fee, and shows the total to drive away." },
  { q: "Can I pay in instalments?", a: "Yes. Finance runs through partner banks for up to seven years, with a down payment from 20%. Use the estimate on any model page, then bring your documents to the showroom for the real offer." },
  { q: "Is the warranty included?", a: "Every new MG is covered by the manufacturer warranty. The service book in the glovebox states the term and what it covers." },
  { q: "Can I change or cancel a reservation?", a: "Open My account, cancel the reservation and book again. Nothing is charged online." },
  { q: "Do you take trade-ins?", a: "Yes. Bring the car, its licence and its service history to a showroom and we value it the same day." }
];
