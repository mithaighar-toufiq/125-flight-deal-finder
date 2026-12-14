# #125 Flight Deal Finder (Intermediate)

Search, filter and sort flight deals, with locally stored price alerts.

## Features
- 36 generated sample deals across 10 Indian cities, 4 fictional airlines
- Filters: from/to city, max price, stops; sort by price/discount/duration/date
- Discount tags, INR formatting, empty state
- Price alerts with validation and a simulated "check now" against sample data
- Alerts persist in localStorage

## Run
Open `index.html` in any browser (works from `file://`, fully offline).

## Tech
Vanilla HTML/CSS/JS in one file, inline SVG logo, `localStorage` only.
Sample data is generated with a seeded pseudo-random generator.

## Honest limits
- **Simulated deals:** all flights, prices and dates are invented sample data,
  labelled in the UI. Nothing is bookable; no real fares or availability.
- Alerts never send email; checks run only against the local sample data.

Built by MITHAIGHAR TOUFIQ
