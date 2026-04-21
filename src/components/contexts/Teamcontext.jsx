import React, { createContext, useContext, useState } from 'react';
import * as images from '../../assets/images';
// ── Membres initiaux (repris depuis la page Team existante) ──
const initialMembers = [
  {
    id: 1,
    name: 'Jean Dupont',
    position: 'Architecte BIM Manager',
    shortDesc: 'Expert en modélisation 3D et coordination BIM.',
    bio: "Jean a plus de 15 ans d'expérience dans l'architecture et la gestion de projets complexes.",
    fullDesc: "Diplômé de l'École Nationale Supérieure d'Architecture, Jean a rejoint notre équipe en 2015. Il est responsable de la mise en place des processus BIM sur tous nos projets.",
    skills: ['Revit', 'Navisworks', 'Dynamo', 'Coordination BIM', 'Management'],
    email: 'jean.dupont@innovconsult.fr',
    phone: '+33 6 12 34 56 78',
    location: 'Paris, France',
    experience: '15+ ans',
    education: 'ENSAPM, Master en Architecture',
    image: [images.projet1],
    social: {
      linkedin: 'https://linkedin.com/in/jeandupont',
      twitter: 'https://twitter.com/jeandupont',
      github: 'https://github.com/jeandupont',
      instagram: '',
    },
  },
  {
    id: 2,
    name: 'Marie Martin',
    position: 'Ingénieure Structure',
    shortDesc: 'Spécialiste en calcul de structures et matériaux innovants.',
    bio: "Marie allie expertise technique et créativité pour concevoir des structures à la fois sûres et esthétiques.",
    fullDesc: "Ingénieure diplômée de Centrale Lyon, Marie a débuté sa carrière dans un bureau d'études spécialisé en génie civil.",
    skills: ['Robot Structural Analysis', 'Advance Steel', 'Calcul sismique', 'Béton armé', 'Charpente métallique'],
    email: 'marie.martin@innovconsult.fr',
    phone: '+33 6 23 45 67 89',
    location: 'Lyon, France',
    experience: '8 ans',
    education: 'Centrale Lyon, Ingénieur en Génie Civil',
    image: [images.projet1],
    social: {
      linkedin: 'https://linkedin.com/in/mariemartin',
      twitter: 'https://twitter.com/mariemartin',
      github: '',
      instagram: '',
    },
  },
  {
    id: 3,
    name: 'Thomas Bernard',
    position: 'Chef de Projet Digital',
    shortDesc: 'Pilote la transformation digitale des processus métier.',
    bio: "Thomas accompagne nos clients dans l'adoption des solutions digitales pour améliorer leur productivité.",
    fullDesc: "Avec un double diplôme en ingénierie et management, Thomas a une vision à la fois technique et stratégique.",
    skills: ['Gestion de projet', 'Méthodes agiles', 'Power BI', 'Trello', 'Jira', 'Conduite du changement'],
    email: 'thomas.bernard@innovconsult.fr',
    phone: '+33 6 34 56 78 90',
    location: 'Bordeaux, France',
    experience: '10 ans',
    education: 'École Centrale, Master en Management de Projet',
    image: [images.projet1],
    social: {
      linkedin: 'https://linkedin.com/in/thomasbernard',
      twitter: '',
      github: '',
      instagram: 'https://instagram.com/thomasbernard',
    },
  },
  {
    id: 4,
    name: 'Sophie Dubois',
    position: "Architecte d'intérieur",
    shortDesc: "Crée des espaces fonctionnels et esthétiques en harmonie avec l'environnement.",
    bio: "Sophie met son sens du détail et sa créativité au service de projets résidentiels et commerciaux.",
    fullDesc: "Diplômée de l'École Camondo, Sophie a travaillé dans plusieurs agences renommées avant de rejoindre notre équipe.",
    skills: ['AutoCAD', 'SketchUp', '3ds Max', 'Photoshop', 'Mood board', 'Sélection matériaux'],
    email: 'sophie.dubois@innovconsult.fr',
    phone: '+33 6 45 67 89 01',
    location: 'Paris, France',
    experience: '7 ans',
    education: "École Camondo, Architecture d'intérieur",
    image: [images.projet1],
    social: {
      linkedin: 'https://linkedin.com/in/sophiedubois',
      twitter: '',
      github: '',
      instagram: 'https://instagram.com/sophiedubois',
    },
  },
];

const TeamContext = createContext();

export const TeamProvider = ({ children }) => {
  const [members, setMembers] = useState(initialMembers);

  const addMember = (newMember) => {
    const member = { ...newMember, id: Date.now() };
    setMembers((prev) => [...prev, member]);
    return member;
  };

  const deleteMember = (id) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <TeamContext.Provider value={{ members, addMember, deleteMember }}>
      {children}
    </TeamContext.Provider>
  );
};

export const useTeam = () => {
  const context = useContext(TeamContext);
  if (!context) throw new Error('useTeam must be used within a TeamProvider');
  return context;
};

export default TeamContext;