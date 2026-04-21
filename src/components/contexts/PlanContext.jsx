import React, { createContext, useContext, useState } from 'react';

// Plans initiaux avec images URL (déjà en ligne)
const initialPlans = [
  {
    id: 1,
    title: 'Plan Maison Moderne',
    description: 'Maison 3 chambres avec garage, jardin et espaces lumineux.',
    category: 'maison',
    surface: '120 m²',
    chambres: 3,
    sdb: 2,
    etages: 1,
    price: '250 000 €',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800',
    gallery: [
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
    ],
    details: ['Garage attenant', 'Jardin de 200 m²', 'Cuisine ouverte', 'Matériaux écologiques', 'Orientation sud', 'Terrasse bois'],
    plansInclus: ['Plan de masse', 'Plans de niveaux', 'Coupes', 'Élévations', 'Détails techniques'],
  },
  {
    id: 2,
    title: 'Plan Villa Luxe',
    description: 'Villa contemporaine avec piscine, terrasse et vue panoramique.',
    category: 'villa',
    surface: '250 m²',
    chambres: 5,
    sdb: 4,
    etages: 2,
    price: '650 000 €',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800',
    ],
    details: ['Piscine chauffée', 'Terrasse 80 m²', 'Home cinéma', 'Domotique intégrée', 'Spa extérieur', 'Garage 3 voitures'],
    plansInclus: ['Plan de masse', 'Plans de niveaux', 'Coupes', 'Élévations', 'Détails techniques', 'Plan piscine'],
  },
  {
    id: 3,
    title: 'Plan Appartement Urbain',
    description: 'Appartement fonctionnel en plein centre-ville, idéal pour famille.',
    category: 'appartement',
    surface: '85 m²',
    chambres: 2,
    sdb: 1,
    etages: 1,
    price: '180 000 €',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
    gallery: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800',
    ],
    details: ['Balcon filant', 'Proche transports', 'Parking en sous-sol', 'Cave', 'Exposition sud-ouest', 'Ascenseur'],
    plansInclus: ["Plan de l'appartement", 'Détails des finitions', 'Plan électrique', 'Plan plomberie'],
  },
];

const PlanContext = createContext();

export const PlanProvider = ({ children }) => {
  const [plans, setPlans] = useState(initialPlans);

  const addPlan = (newPlan) => {
    const plan = { ...newPlan, id: Date.now() };
    setPlans((prev) => [...prev, plan]);
    return plan;
  };

  const deletePlan = (id) => {
    setPlans((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <PlanContext.Provider value={{ plans, addPlan, deletePlan }}>
      {children}
    </PlanContext.Provider>
  );
};

export const usePlans = () => {
  const context = useContext(PlanContext);
  if (!context) throw new Error('usePlans must be used within a PlanProvider');
  return context;
};

export default PlanContext;
