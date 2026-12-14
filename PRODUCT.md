# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Adults aged 30 to 60 who live or work in Icaraí, Niterói (RJ). They are busy professionals who keep putting off the dentist, because of lack of time, fear, or bad experiences with rushed clinics. They want something serious, with no sales pressure, and they decide on their phone before sending a message.

## Product Purpose
A one-page site for Clínica Aurora Odontologia, a FICTIONAL dental clinic built as Camila's freelance portfolio piece (99Freelas, Workana). The conversion is a WhatsApp conversation to book an evaluation. Success means visitors understand what the clinic does and why it is different, and then tap WhatsApp.

## Positioning
Digital technology in the visitor's favor: intraoral scanning, digital X-ray, CT-planned guided implant surgery, and digital smile simulation before veneers. Everything is shown on screen to the patient during a 60-minute evaluation, and they take home a written plan with timelines and prices. The technology exists to explain things, not to impress.

## Operating Context
- Visitors arrive from Google, Instagram and referrals, mostly on mobile.
- The visitor reads, compares and taps WhatsApp. An n8n bot will answer WhatsApp later.
- The site will be published on GitHub Pages (`camila-da-paixao-mendes.github.io/landing-clinica-aurora/`).

## Capabilities and Constraints
- Pure HTML, CSS and JS, with no framework or build step.
- WhatsApp links are built in JS from one constant (`WHATSAPP_NUMBER`) plus the `data-msg` pre-filled message of each link. Each link also has a static `href` fallback. A floating round WhatsApp bubble sits at the bottom right.
- Features to keep:
  - before/after drag comparator with treatment tabs;
  - a "Resultados de pacientes" gallery, hidden until the images exist;
  - photo carousel in "Quem somos";
  - FAQ built on native `<details>`;
  - Google Maps embed;
  - mobile menu;
  - JSON-LD for a `Dentist`.
- Content to keep: 6 treatments with durations, the 3-step first visit, a team of 3, 3 testimonials, 6 FAQ answers, the address, opening hours and the evaluation price.
- Copy may be freely rewritten as long as the facts stay the same (confirmed by the user).

## Brand Commitments
- Name: Clínica Aurora Odontologia ("Aurora").
- The user rejected anything that looks AI-generated and prefers real-looking photography of a real local clinic.
- Visual identity is a commitment (user decision, 2026-12-11, after seeing new directions): keep the existing palette (porcelain plus petrol blue), the Prata plus Albert Sans pairing and the section structure. Further work is premium refinement of this identity, not a redesign.

## Evidence on Hand
All of it is fictional and must stay labeled as such in the footer.
- Facts and figures:
  - 12 years in Niterói;
  - 60-minute evaluation;
  - 3 specialists;
  - Google rating 4.9 from 312 reviews (fictional);
  - evaluation R$ 180, credited against treatment;
  - 10 interest-free installments;
  - address Rua Gavião Peixoto, 182, sala 704, Icaraí;
  - hours Mon–Fri 8h–19h and Sat 8h–13h;
  - WhatsApp (21) 90000-0000 (placeholder).
- Team: Dra. Helena Duarte (dentistry and smile aesthetics, CRO-RJ 99.101, technical lead), Dr. Rafael Moura (orthodontics and aligners, 99.102), Dra. Luísa Campos (implants and periodontics, 99.103). Names and CRO numbers are invented.
- Photos:
  - Clinic room: Kari Bjorn, Unsplash, `assets/img/hero-consultorio.webp`.
  - People: Pexels stock models (Emily Gaibor series and others), in `assets/img/quem-somos*.webp` and `assets/img/equipe/`.
  - Before/after cases: AI illustrations in `assets/img/casos/`.
- Do not invent new claims: no new numbers, awards, equipment brands or prices.

## Product Principles
1. Technology is shown working on the patient's own case, not listed as a selling point.
2. Nothing is hidden: process, timelines and prices are stated before treatment starts.
3. Every page leads to one action, a WhatsApp conversation.
4. It is honest about being fictional: credits and disclaimers stay visible.

## Accessibility & Inclusion
WCAG AA contrast, visible keyboard focus, `prefers-reduced-motion` respected, mobile first.
