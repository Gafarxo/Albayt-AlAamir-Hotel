# Albayt Al-Aamir — Hotel Website

A polished, responsive **Sudanese-inspired hospitality concept** built using HTML, CSS and vanilla JavaScript. Originally created for the Tech Nexus MERN Bootcamp and refreshed with an editorial visual direction.

**Live demo (default branch):** https://gafarxo.github.io/Albayt-AlAamir-Hotel/

## What is included

- Responsive, mobile-first navigation with accessible keyboard controls
- Editorial hero, hotel story, room cards and experience highlights
- Enquiry form with native validation that **prepares an email** using the visitor's email app (it does not submit or store reservations)
- Semantic HTML, skip link, visible focus treatment, reduced-motion support and descriptive image alternatives
- Responsive typography, consistent visual tokens and locally hosted hotel imagery
- Lightweight, framework-free static site

## Running locally

Clone this repository and open `index.html` in your browser, or serve it with any static file server. No packages, build tools or API keys are required.

## Project structure

- `index.html` — page content, SEO metadata and semantic layout
- `style.css` — component styles and responsive breakpoints
- `main.js` — navigation and email enquiry interactions
- `images/` — existing photo assets

## Important notes

This is a **portfolio/concept project**, not a live booking platform. Room descriptions and images are illustrative. There is no availability database, payment processing or booking backend. The enquiry form opens an email draft to `info@albaytalaamir.com`; verify and replace this example address with an actively monitored inbox before publishing as a real business. The project deliberately avoids inventing rates, reviews, star ratings and business metrics.

Before a production launch, verify all property information, photo usage rights and contact details, and add an appropriate privacy policy if data processing is introduced.

## Manual QA checklist

- [ ] At widths 375px, 768px and 1440px, confirm no horizontal overflow and readable text
- [ ] Open and close the mobile menu using mouse, keyboard and Escape; selecting a link closes the menu
- [ ] Check room and navigation links scroll to their intended sections
- [ ] Submit an empty or malformed enquiry and confirm browser validation appears
- [ ] Submit a valid enquiry and confirm the email client receives the correct subject and body
- [ ] Verify all local images load and check visible focus states

Built by Gafar.
