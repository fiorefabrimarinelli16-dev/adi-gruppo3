# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS, no build step, deployable on any hosting (confirmed in the brief). Motion with GSAP (core, ScrollTrigger, SplitText, Flip), self-hosted. Forms ship with an empty `action` to be wired to the client's provider.

## Users

- Visitors planning a trip to the museum in Milan (Italian and international), mostly on mobile, who need hours, prices, address and a ticket link fast.
- Design-literate audience (students, professionals, press) following exhibitions, events and the Compasso d'Oro archive.
- Families and schools looking for Junior Design Lab workshops and guided visits.
- Companies looking for event spaces (Organizza il tuo evento) and partners/Amici del museo.

## Product Purpose

Public website of ADI Design Museum – Compasso d'Oro, Milan. Redesign from the public URL only (no CMS, analytics or brand files). Success means more conversions on tickets, guided visits, events, shop and newsletter, WCAG 2.1 AA accessibility, better Core Web Vitals than the original baseline, and excellent mobile use, in Italian and English.

## Positioning

The only museum built around the Compasso d'Oro, the oldest and most authoritative Italian design award (collezione storica, 401 premiati schede on the current site), in a former tram depot / electricity plant in Milan's Monumentale district.

## Operating Context

- University assignment context (Laboratorio web design e multimedia, Corso B, Gruppo 3); the group's own site map, content plan and 21 wireframes in `modificabili/` and `wireframe_pagine/` are the confirmed basis of the information architecture.
- Ticketing is external: https://ticket.adidesignmuseum.org/ (cashless). Junior Design Lab tickets on Eventbrite.
- Survey material in `_rilievo/` (crawl, screenshots, SEO, a11y, performance baseline, taste, motion catalog).

## Capabilities and Constraints

- Facts must stay unchanged: hours, prices, addresses, exhibition and event names. Tone and CTAs are rewritten.
- Known facts: Piazza Compasso d'Oro 1, 20154 Milano (entrances via Ceresio 7, via Bramante 42, Piazzale Cimitero Monumentale); open every day except Friday, 10:30–20:00, last entry 19:15; Intero 15 €, Ridotto 12 €, Gratuito 0 €, convenzioni; M5 Monumentale, M2 Garibaldi FS, tram 2/4/12/14, bus 57/70/94, BikeMi 191.
- Scope: every unique page plus each template (mostra, evento, premiato, collezione) with 3–4 real examples and full indexes, IT and EN.
- Open: shop URL (none found on the site), newsletter/form provider, photo usage rights, guided-visit booking flow.

## Brand Commitments

- Logo ADI Design Museum / Compasso d'Oro is the client's mark: use as supplied by the client; placeholder until confirmed.
- Visual identity is free (palette, fonts, style); Van Gogh Museum is a reference for mood and structure (menu, home, visit/tickets) only — no assets or text copied.

## Evidence on Hand

- Real texts and facts from the public site (`_rilievo/adi/pages.json`), 182 unique images referenced; rights to be confirmed by the client.
- No testimonials, visitor numbers or press quotes collected: do not invent them.

## Product Principles

1. Visit first: hours, price and ticket within one tap from any page.
2. The archive is the asset: Compasso d'Oro objects are the museum's unique content and lead the storytelling.
3. Facts are sacred, voice is editorial.
4. Same experience in Italian and English, mobile first.
5. Motion serves reading, never blocks it.

## Accessibility & Inclusion

WCAG 2.1 AA. Respect `prefers-reduced-motion`. Building is barrier-free (Design for All page): accessibility info must be easy to find.
