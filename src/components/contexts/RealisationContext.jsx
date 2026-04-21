// contexts/RealisationContext.jsx
import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import axios from 'axios';
import * as images from '../../assets/images';

const RealisationContext = createContext();

// ─── Réalisations statiques (toujours présentes) ─────────────
const staticRealisations = [
  {
    _id: 'static-1', id: 1,
    title: 'Tour Horizons', category: 'architecture', secteur: 'Architecture & BIM',
    client: 'Groupe Professionnel', location: 'Kinshasa DRC', year: '2024', status: 'Livré',
    description: "Complexe de bureaux innovant de 25 étages avec conception bioclimatique et intégration BIM avancée.",
    image: images.real,
    details: ['Surface : 45,000 m²', 'Budget : 85M €', 'Certification : HQE, BREEAM'],
    images: [images.real1, images.real2, images.real3],
    technologies: ['BIM', 'REVIT', 'NAVISWORKS'], equipe: ['Kitoko Abula', 'Kitoko Kayembe'],
  },
  {
    _id: 'static-2', id: 2,
    title: 'Pont de la Liberté', category: 'btp', secteur: 'Génie Civil',
    client: 'Métropole de Lyon', location: 'Lyon, France', year: '2023', status: 'En cours',
    description: "Pont haubané de 450m franchissant le Rhône avec structure mixte acier-béton.",
    image: images.real2,
    details: ['Longueur : 450 m', 'Budget : 120M €'], images: [images.real2],
    technologies: ['ROBOT', 'ANSYS'], equipe: ['Meya', 'Kitoko'],
  },
  {
    _id: 'static-3', id: 3,
    title: 'Échangeur Autoroutier', category: 'transport', secteur: 'Infrastructure routière',
    client: 'DIR Méditerranée', location: 'Kasangulu, DRC', year: '2024', status: 'Livré',
    description: "Échangeur autoroutier complexe à 4 niveaux.",
    image: images.real3, details: ["4 niveaux d'échange"], images: [images.real3],
    technologies: ['INFRAWORKS', 'CIVIL 3D'], equipe: ['Claire', 'Marc'],
  },
  {
    _id: 'static-4', id: 4,
    title: 'Ferme Intelligente', category: 'elevage', secteur: 'Élevage moderne',
    client: 'Coopérative Normande', location: 'Normandie, DRC', year: '2024', status: 'Livré',
    description: "Ferme laitière 4.0 avec robots de traite et monitoring connecté.",
    image: images.real4, details: ['500 vaches laitières', '8 robots de traite'],
    images: [images.real4], technologies: ['IoT', 'ROBOTIQUE'], equipe: ['Claire Petit'],
  },
  {
    _id: 'static-5', id: 5,
    title: 'Ferme Aquacole', category: 'pisciculture', secteur: 'Pisciculture',
    client: 'Océan', location: 'DRC', year: '2023', status: 'En cours',
    description: "Ferme aquacole en circuit fermé avec système de filtration avancé.",
    image: images.real5, details: ['Production : 200t/an'], images: [images.real5],
    technologies: ['RAS', 'IoT'], equipe: ['Claire Petit'],
  },
  {
    _id: 'static-6', id: 6,
    title: 'Plateforme Digitale Innov', category: 'digital', secteur: 'Transformation digitale',
    client: 'Innov Group', location: 'Limete DRC', year: '2024', status: 'Livré',
    description: "Plateforme de gestion intégrée pour le suivi de projets d'ingénierie.",
    image: images.real6, details: ['500 utilisateurs', '1000+ projets gérés'],
    images: [images.real6], technologies: ['REACT', 'NODE.JS'], equipe: ['Lucas Roux'],
  },
  {
    _id: 'static-7', id: 7,
    title: 'ÉcoQuartier des Rives', category: 'architecture', secteur: 'Urbanisme durable',
    client: 'Ville de Bordeaux', location: 'Bordeaux, France', year: '2024', status: 'Livré',
    description: "Écoquartier de 15 hectares mêlant logements, commerces et espaces verts.",
    image: images.real9, details: ['1,200 logements', "25,000 m² d'espaces verts"],
    images: [images.real9], technologies: ['BIM', 'ARCHICAD'], equipe: ['Bernard', 'Sophie'],
  },
];

export const RealisationProvider = ({ children }) => {
  const [dbRealisations, setDbRealisations] = useState([]);

  // Charger les réalisations depuis le backend
  const fetchRealisations = useCallback(async () => {
    try {
      const res = await axios.get('/api/realisations');
      setDbRealisations(res.data);
    } catch (err) {
      console.error('fetchRealisations error:', err);
    }
  }, []);

  // Toutes les réalisations = statiques + backend
  const realisations = useMemo(() => {
    return [...staticRealisations, ...dbRealisations];
  }, [dbRealisations]);

  const addRealisation = useCallback(async (newRealisation) => {
    try {
      const res = await axios.post('/api/realisations', newRealisation);
      setDbRealisations(prev => [...prev, res.data]);
      return res.data;
    } catch (err) {
      console.error('addRealisation error:', err.response?.data || err.message);
      throw err;
    }
  }, []);

  const deleteRealisation = useCallback(async (id) => {
    // Les réalisations statiques ne peuvent pas être supprimées
    if (typeof id === 'string' && id.startsWith('static-')) return;
    try {
      await axios.delete(`/api/realisations/${id}`);
      setDbRealisations(prev => prev.filter(r => r._id !== id && r.id !== id));
    } catch (err) {
      console.error('deleteRealisation error:', err.response?.data || err.message);
      throw err;
    }
  }, []);

  const value = useMemo(
    () => ({ realisations, fetchRealisations, addRealisation, deleteRealisation }),
    [realisations, fetchRealisations, addRealisation, deleteRealisation]
  );

  return (
    <RealisationContext.Provider value={value}>
      {children}
    </RealisationContext.Provider>
  );
};

export const useRealisations = () => {
  const context = useContext(RealisationContext);
  if (!context) throw new Error('useRealisations must be used within a RealisationProvider');
  return context;
};

export default RealisationContext;