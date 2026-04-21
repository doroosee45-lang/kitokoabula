import React from 'react';
import SecteurPage from './SecteurPage';
import * as images from '../../assets/images';

// ─────────────────────────────────────────────────────────────
// 1. ARCHITECTURE & BIM
// ─────────────────────────────────────────────────────────────
export const Architecture = () => (
  <SecteurPage
    secteurKey="architecture"
    heroTitle="Architecture & BIM"
    heroSubtitle="Des conceptions innovantes qui allient esthétique, fonctionnalité et durabilité"
    heroImages={[images.real, images.real]}
  />
);

// ─────────────────────────────────────────────────────────────
// 2. BTP & GÉNIE CIVIL
// ─────────────────────────────────────────────────────────────
export const Btp = () => (
  <SecteurPage
    secteurKey="btp"
    heroTitle="BTP & Génie Civil"
    heroSubtitle="Des ouvrages solides, durables et conçus avec les meilleures technologies"
    heroImages={[images.real2, images.real3]}
  />
);

// ─────────────────────────────────────────────────────────────
// 3. TRANSPORT & INFRASTRUCTURES
// ─────────────────────────────────────────────────────────────
export const Transport = () => (
  <SecteurPage
    secteurKey="transport"
    heroTitle="Transport & Infrastructures"
    heroSubtitle="Des infrastructures qui connectent les territoires et fluidifient les échanges"
    heroImages={[images.real3, images.real4]}
  />
);

// ─────────────────────────────────────────────────────────────
// 4. ÉLEVAGE
// ─────────────────────────────────────────────────────────────
export const Elevage = () => (
  <SecteurPage
    secteurKey="elevage"
    heroTitle="Élevage"
    heroSubtitle="Des solutions modernes pour une agriculture connectée et productive"
    heroImages={[images.real4, images.real5]}
  />
);

// ─────────────────────────────────────────────────────────────
// 5. PISCICULTURE
// ─────────────────────────────────────────────────────────────
export const Pisciculture = () => (
  <SecteurPage
    secteurKey="pisciculture"
    heroTitle="Pisciculture"
    heroSubtitle="Des systèmes aquacoles durables et performants"
    heroImages={[images.real5, images.real6]}
  />
);

// ─────────────────────────────────────────────────────────────
// 6. DIGITAL & IT
// ─────────────────────────────────────────────────────────────
export const Digital = () => (
  <SecteurPage
    secteurKey="digital"
    heroTitle="Digital & IT"
    heroSubtitle="La transformation digitale au service de vos projets d'ingénierie"
    heroImages={[images.real6, images.real9]}
  />
);

// Export par défaut → Architecture
export default Architecture;