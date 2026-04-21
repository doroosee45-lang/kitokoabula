import React, { createContext, useContext, useState, useEffect } from 'react';
import * as images from '../../assets/images';

const ProjectContext = createContext();

// Projets initiaux (ceux déjà dans Projets.jsx)
const initialProjects = [
  {
    id: 1,
    title: 'Tour Horizons',
    category: 'architecture',
    sector: 'Architecture & BIM',
    location: 'Paris, France',
    year: '2024',
    status: 'Terminé',
    description: 'Complexe de bureaux innovant de 25 étages avec conception bioclimatique et intégration BIM avancée.',
    image: images.projet1,
    details: [
      "Surface : 45,000 m²",
      "Budget : 85M €",
      "Certification : HQE, BREEAM",
      "Maître d'ouvrage : Groupe Horizon"
    ],
    images: [images.projet1, images.projet1, images.projet1],
  },
  {
    id: 2,
    title: 'Pont de la Liberté',
    category: 'btp',
    sector: 'Génie Civil',
    location: 'Lyon, France',
    year: '2023',
    status: 'En cours',
    description: 'Pont haubané de 450m franchissant le Rhône avec structure mixte acier-béton.',
    image: images.projet2,
    details: [
      'Longueur : 450 m',
      'Budget : 120M €',
      'Hauteur des pylônes : 85 m',
      "Maître d'ouvrage : Métropole de Lyon"
    ],
    images: [images.projet2, images.projet2, images.projet2],
  },
];

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState(() => {
    try {
      const stored = localStorage.getItem('projets_db');
      if (stored) {
        const parsed = JSON.parse(stored);
        // Rehydrate images des projets initiaux si id <= 2
        return parsed.map(p => {
          const initial = initialProjects.find(ip => ip.id === p.id);
          if (initial) return initial;
          return p;
        });
      }
    } catch (e) {}
    return initialProjects;
  });

  useEffect(() => {
    // Sauvegarder seulement les projets ajoutés (id > 2) pour éviter de stocker les imports
    const toStore = projects.filter(p => p.id > 2);
    localStorage.setItem('projets_db', JSON.stringify(toStore));
  }, [projects]);

  const addProject = (newProject) => {
    const id = Date.now();
    const project = { ...newProject, id };
    setProjects(prev => [...prev, project]);
    return id;
  };

  const deleteProject = (id) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  const updateProject = (id, updatedData) => {
    setProjects(prev =>
      prev.map(p => (p.id === id ? { ...p, ...updatedData } : p))
    );
  };

  return (
    <ProjectContext.Provider value={{ projects, addProject, deleteProject, updateProject }}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (!context) throw new Error('useProjects must be used within a ProjectProvider');
  return context;
};

export default ProjectContext;
