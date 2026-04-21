import React, { createContext, useContext, useState } from 'react';
import * as images from '../../assets/images';

const BureauContext = createContext();

const initialTeam = [
  {
    id: 1,
    name: 'Mr Abula Kitoko',
    role: 'Directeur Général',
    department: 'Direction',
    image: images.arch12,
    bio: "15 ans d'expérience en ingénierie et management de projets complexes",
    social: { linkedin: '#', twitter: '#', email: 'a.kitoko@innov-consult.fr' },
  },
  {
    id: 2,
    name: 'Thomas Bernard',
    role: 'Directeur Architecture & BIM',
    department: 'Architecture',
    image: images.arch10,
    bio: 'Expert BIM avec plus de 50 projets à son actif',
    social: { linkedin: '#', twitter: '#', email: 't.bernard@innov-consult.fr' },
  },
  {
    id: 3,
    name: 'Marie Dubois',
    role: 'Ingénieur Génie Civil',
    department: 'BTP',
    image: images.arch11,
    bio: 'Spécialiste en calcul de structures complexes',
    social: { linkedin: '#', twitter: '#', email: 'm.dubois@innov-consult.fr' },
  },
  {
    id: 4,
    name: 'Pierre Moreau',
    role: 'Ingénieur Transport',
    department: 'Infrastructures',
    image: images.arch13,
    bio: 'Expert en mobilité et aménagement urbain',
    social: { linkedin: '#', twitter: '#', email: 'p.moreau@innov-consult.fr' },
  },
  {
    id: 5,
    name: 'Claire Petit',
    role: 'Ingénieur Agronome',
    department: 'Agro',
    image: images.arch14,
    bio: 'Spécialiste en agriculture connectée',
    social: { linkedin: '#', twitter: '#', email: 'c.petit@innov-consult.fr' },
  },
  {
    id: 6,
    name: 'Lucas Roux',
    role: 'Lead Developer',
    department: 'Digital & IT',
    image: images.real7,
    bio: 'Expert MERN et architecture cloud',
    social: { linkedin: '#', twitter: '#', email: 'l.roux@innov-consult.fr' },
  },
];

export const BureauProvider = ({ children }) => {
  const [team, setTeam] = useState(() => {
    try {
      const stored = localStorage.getItem('bureau_team_db');
      if (stored) {
        const parsed = JSON.parse(stored);
        // Rehydrate les membres initiaux (id 1-6) avec leurs images importées
        return [
          ...initialTeam,
          ...parsed.filter(m => m.id > 6),
        ];
      }
    } catch (e) {}
    return initialTeam;
  });

  // Persister seulement les membres ajoutés manuellement
  const persist = (updatedTeam) => {
    const toStore = updatedTeam.filter(m => m.id > 6);
    localStorage.setItem('bureau_team_db', JSON.stringify(toStore));
  };

  const addMembre = (newMembre) => {
    const id = Date.now();
    const membre = { ...newMembre, id };
    setTeam(prev => {
      const updated = [...prev, membre];
      persist(updated);
      return updated;
    });
    return id;
  };

  const deleteMembre = (id) => {
    setTeam(prev => {
      const updated = prev.filter(m => m.id !== id);
      persist(updated);
      return updated;
    });
  };

  const updateMembre = (id, data) => {
    setTeam(prev => {
      const updated = prev.map(m => m.id === id ? { ...m, ...data } : m);
      persist(updated);
      return updated;
    });
  };

  return (
    <BureauContext.Provider value={{ team, addMembre, deleteMembre, updateMembre }}>
      {children}
    </BureauContext.Provider>
  );
};

export const useBureau = () => {
  const context = useContext(BureauContext);
  if (!context) throw new Error('useBureau must be used within a BureauProvider');
  return context;
};

export default BureauContext;
