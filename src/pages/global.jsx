import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { io } from 'socket.io-client';
import {
  FaProjectDiagram, FaCloud, FaBuilding, FaImages,
  FaDrawPolygon, FaHardHat, FaTruck, FaHorse,
  FaFish, FaLaptopCode, FaMapMarkedAlt, FaUsers,
  FaChartBar, FaFileAlt, FaCheckCircle, FaClock, FaUserTie,
  FaCircle,
} from 'react-icons/fa';
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';

// ─── Pages du dashboard ───────────────────────────────────────
const pages = [
  { name: 'Gestion Projets',       icon: <FaProjectDiagram />, to: '/projets',       addTo: '/projets/add' },
  { name: 'Transformation Digit.', icon: <FaCloud />,          to: '/digitalisation', addTo: '/digitalisation' },
  { name: 'Notre Bureau',          icon: <FaBuilding />,        to: '/bureau',         addTo: '/addMembre' },
  { name: 'Réalisations',          icon: <FaImages />,          to: '/realisations',   addTo: '/addRealisation' },
  { name: 'Architecture BIM',      icon: <FaDrawPolygon />,     to: '/architecture',   addTo: '/addSecteurProject/architecture' },
  { name: 'BTP & Génie Civil',     icon: <FaHardHat />,         to: '/btp',            addTo: '/addSecteurProject/btp' },
  { name: 'Transport & Infra',     icon: <FaTruck />,           to: '/transport',      addTo: '/addSecteurProject/transport' },
  { name: 'Élevage Moderne',       icon: <FaHorse />,           to: '/elevage',        addTo: '/addSecteurProject/elevage' },
  { name: 'Pisciculture',          icon: <FaFish />,            to: '/pisciculture',   addTo: '/addSecteurProject/pisciculture' },
  { name: 'Solutions Digitales',   icon: <FaLaptopCode />,      to: '/digital',        addTo: '/addSecteurProject/digital' },
  { name: 'Plans Architecturaux',  icon: <FaMapMarkedAlt />,    to: '/plan',           addTo: '/plan/add' },
  { name: 'Notre Équipe',          icon: <FaUsers />,           to: '/team',           addTo: '/addteam' },
];

const colorBorderMap = { blue: 'border-blue-500', orange: 'border-orange-500', green: 'border-green-500', purple: 'border-purple-500' };
const colorBgMap     = { blue: 'bg-blue-100',     orange: 'bg-orange-100',     green: 'bg-green-100',     purple: 'bg-purple-100' };
const colorTextMap   = { blue: 'text-blue-500',   orange: 'text-orange-500',   green: 'text-green-500',   purple: 'text-purple-500' };

const STAT_ICONS = {
  'Pages totales':    <FaFileAlt />,
  'Projets en cours': <FaClock />,
  'Projets terminés': <FaCheckCircle />,
  'Membres équipe':   <FaUserTie />,
};

// ─── Valeurs par défaut pendant le chargement ─────────────────
const DEFAULT_STATS = [
  { label: 'Pages totales',    value: '—', color: 'blue'   },
  { label: 'Projets en cours', value: '—', color: 'orange' },
  { label: 'Projets terminés', value: '—', color: 'green'  },
  { label: 'Membres équipe',   value: '—', color: 'purple' },
];

const AdminDashboard = () => {
  const [connected, setConnected]   = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [data, setData]             = useState({
    stats:              DEFAULT_STATS,
    projectStatus:      [],
    monthlyActivity:    [],
    contentRepartition: [],
    secteurCounts:      [],
  });

  const socketRef = useRef(null);

  useEffect(() => {
    // Crée le socket seulement si pas déjà créé
    if (!socketRef.current) {
      const socket = io("http://localhost:5000", {
        transports: ["websocket", "polling"],
        reconnection: true,
        reconnectionAttempts: 10,
        reconnectionDelay: 2000
      });

      socketRef.current = socket;

      socket.on("connect", () => {
        setConnected(true);
        console.log("Socket connecté ✅", socket.id);
      });

      socket.on("disconnect", () => {
        setConnected(false);
        console.log("Socket déconnecté ❌");
      });

      socket.on("connect_error", (err) => {
        console.warn("Erreur Socket :", err.message);
      });
    }

    // Nettoyage lors du démontage
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
        console.log("Socket fermé");
      }
    };
  }, []);

  const cardVariants = {
    hidden:   { opacity: 0, y: 30 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.05, ease: 'easeOut' } }),
  };

  const statVariants = {
    hidden:   { opacity: 0, scale: 0.8 },
    visible: (i) => ({ opacity: 1, scale: 1, transition: { duration: 0.4, delay: i * 0.1, ease: 'easeOut' } }),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }} className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Tableau de bord administrateur</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-4" />
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-3">
            Gérez l'ensemble des pages et contenus de votre site.
          </p>

          {/* Indicateur temps réel */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100 text-sm">
            <FaCircle className={`text-xs ${connected ? 'text-green-500' : 'text-red-400'}`} />
            <span className={connected ? 'text-green-700 font-medium' : 'text-red-600'}>
              {connected ? 'Connecté en temps réel' : 'Reconnexion...'}
            </span>
            {lastUpdate && (
              <span className="text-gray-400 ml-2">· Mis à jour à {lastUpdate}</span>
            )}
          </div>
        </motion.div>

        {/* Cartes de statistiques — données réelles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {data.stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              custom={index} initial="hidden" animate="visible" variants={statVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`bg-white rounded-xl shadow-lg p-6 border-l-4 ${colorBorderMap[stat.color]}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm uppercase">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{stat.value}</p>
                </div>
                <div className={`text-3xl ${colorTextMap[stat.color]} ${colorBgMap[stat.color]} p-3 rounded-full`}>
                  {STAT_ICONS[stat.label]}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Graphiques ligne 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

          {/* Activité mensuelle — données réelles */}
          <motion.div
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">Activité mensuelle</h3>
              <FaChartBar className="text-2xl text-blue-500" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.monthlyActivity}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="projets"      fill="#3b82f6" radius={[4,4,0,0]} />
                <Bar dataKey="realisations" fill="#a855f7" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Répartition par secteur — données réelles */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">Projets par secteur</h3>
              <FaChartBar className="text-2xl text-green-500" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.secteurCounts} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" allowDecimals={false} />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip />
                <Bar dataKey="value" fill="#22c55e" radius={[0,4,4,0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Graphiques ligne 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">

          {/* Statuts des projets — données réelles */}
          <motion.div
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">Statuts des projets</h3>
              <FaChartBar className="text-2xl text-purple-500" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={data.projectStatus}
                  cx="50%" cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => percent > 0 ? `${name} ${(percent * 100).toFixed(0)}%` : ''}
                  outerRadius={80}
                  dataKey="value"
                >
                  {data.projectStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Répartition des contenus — données réelles */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">Répartition des contenus</h3>
            <div className="space-y-5">
              {data.contentRepartition.map((item, i) => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>{item.label}</span>
                    <span className="font-semibold">{item.value}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.value}%` }}
                      transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                      className={`h-2.5 rounded-full ${i === 0 ? 'bg-blue-600' : i === 1 ? 'bg-purple-600' : 'bg-green-600'}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Grille des pages */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pages.map((page, index) => (
            <motion.div
              key={page.name}
              custom={index} initial="hidden" animate="visible" variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="text-3xl text-blue-600 mr-3">{page.icon}</div>
                  <h3 className="text-xl font-bold text-gray-800">{page.name}</h3>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 mt-4">
                  <Link to={page.to}
                    className="flex-1 text-center px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-300 font-medium">
                    Voir la page
                  </Link>
                  <Link to={page.addTo}
                    className="flex-1 text-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-medium shadow-md hover:shadow-lg">
                    Ajouter
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Déconnexion */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <Link to="/logout"
            className="inline-flex items-center px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors duration-300">
            Déconnexion
          </Link>
        </motion.div>

      </div>
    </div>
  );
};

export default AdminDashboard;







import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FaProjectDiagram,
  FaCloud,
  FaBuilding,
  FaImages,
  FaDrawPolygon,
  FaHardHat,
  FaTruck,
  FaHorse,
  FaFish,
  FaLaptopCode,
  FaMapMarkedAlt,
  FaUsers,
  FaChartBar,
  FaFileAlt,
  FaCheckCircle,
  FaClock,
  FaUserTie,
} from 'react-icons/fa';

// Importer les composants Recharts
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// Configuration des pages avec leurs icônes et liens
// Configuration des pages avec des noms plus spécifiques

// ✅ Les 6 secteurs ont maintenant le bon paramètre dans addTo
const pages = [
  { name: 'Gestion Projets',      icon: <FaProjectDiagram />, to: '/projets',       addTo: '/projets/add'                      },
  { name: 'Transformation Digit.', icon: <FaCloud />,          to: '/digitalisation', addTo: '/digitalisation'                  },
  { name: 'Notre Bureau',          icon: <FaBuilding />,        to: '/bureau',         addTo: '/addMembre'                       },
  { name: 'Réalisations',          icon: <FaImages />,          to: '/realisations',   addTo: '/addRealisation'                  },


  
  { name: 'Architecture BIM',      icon: <FaDrawPolygon />,     to: '/architecture',   addTo: '/addSecteurProject/architecture'  },
  { name: 'BTP & Génie Civil',     icon: <FaHardHat />,         to: '/btp',            addTo: '/addSecteurProject/btp'           },
  { name: 'Transport & Infra',     icon: <FaTruck />,           to: '/transport',      addTo: '/addSecteurProject/transport'     },
  { name: 'Élevage Moderne',       icon: <FaHorse />,           to: '/elevage',        addTo: '/addSecteurProject/elevage'       },
  { name: 'Pisciculture',          icon: <FaFish />,            to: '/pisciculture',   addTo: '/addSecteurProject/pisciculture'  },
  { name: 'Solutions Digitales',   icon: <FaLaptopCode />,      to: '/digital',        addTo: '/addSecteurProject/digital'       },
  { name: 'Plans Architecturaux',  icon: <FaMapMarkedAlt />,    to: '/plan',           addTo: '/plan/add'              },
  { name: 'Notre Équipe',          icon: <FaUsers />,           to: '/team',           addTo: '/addteam'              },


  // Ajoutez ici d'autres pages comme Graphisme, Statistiques, etc.
  // { name: 'Graphisme', icon: <FaPalette />, to: '/graphisme', addTo: '/admin/ajouter/graphisme' },
  // { name: 'Statistiques', icon: <FaChartLine />, to: '/statistiques', addTo: '/admin/ajouter/statistiques' },
];
// Données simulées pour les statistiques
const stats = [
  { label: 'Pages totales', value: 24, icon: <FaFileAlt />, color: 'blue' },
  { label: 'Projets en cours', value: 12, icon: <FaClock />, color: 'orange' },
  { label: 'Projets terminés', value: 18, icon: <FaCheckCircle />, color: 'green' },
  { label: 'Membres équipe', value: 8, icon: <FaUserTie />, color: 'purple' },
];

// Données pour le graphique en barres (activité mensuelle)
const monthlyActivity = [
  { month: 'Jan', projets: 65, visites: 120 },
  { month: 'Fév', projets: 72, visites: 132 },
  { month: 'Mar', projets: 80, visites: 145 },
  { month: 'Avr', projets: 58, visites: 110 },
  { month: 'Mai', projets: 64, visites: 125 },
  { month: 'Jun', projets: 70, visites: 140 },
];

// Données pour le graphique en courbes (évolution des projets)
const projectTrend = [
  { month: 'Jan', valeur: 65 },
  { month: 'Fév', valeur: 72 },
  { month: 'Mar', valeur: 80 },
  { month: 'Avr', valeur: 58 },
  { month: 'Mai', valeur: 64 },
  { month: 'Jun', valeur: 70 },
];

// Données pour le graphique en secteurs (statuts des projets)
const projectStatus = [
  { name: 'En cours', value: 12, color: '#f97316' },
  { name: 'Terminés', value: 18, color: '#22c55e' },
  { name: 'En attente', value: 5, color: '#3b82f6' },
  { name: 'Annulés', value: 2, color: '#ef4444' },
];

// Mapping des couleurs pour les bordures (solution pour éviter les classes dynamiques)
const colorBorderMap = {
  blue: 'border-blue-500',
  orange: 'border-orange-500',
  green: 'border-green-500',
  purple: 'border-purple-500',
};

const colorBgMap = {
  blue: 'bg-blue-100',
  orange: 'bg-orange-100',
  green: 'bg-green-100',
  purple: 'bg-purple-100',
};

const colorTextMap = {
  blue: 'text-blue-500',
  orange: 'text-orange-500',
  green: 'text-green-500',
  purple: 'text-purple-500',
};

const AdminDashboard = () => {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: i * 0.05, ease: 'easeOut' },
    }),
  };

  const statVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, delay: i * 0.1, ease: 'easeOut' },
    }),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Tableau de bord administrateur
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Gérez l'ensemble des pages et contenus de votre site.
          </p>
        </motion.div>

        {/* Cartes de statistiques */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              custom={index}
              initial="hidden"
              animate="visible"
              variants={statVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`bg-white rounded-xl shadow-lg p-6 border-l-4 ${colorBorderMap[stat.color]}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm uppercase">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{stat.value}</p>
                </div>
                <div className={`text-3xl ${colorTextMap[stat.color]} ${colorBgMap[stat.color]} p-3 rounded-full`}>
                  {stat.icon}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Première rangée de graphiques : Barres + Courbe */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Graphique en barres (activité mensuelle) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">Activité mensuelle</h3>
              <FaChartBar className="text-2xl text-blue-500" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyActivity}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="projets" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="visites" fill="#a855f7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Graphique en courbes (évolution des projets) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">Évolution des projets</h3>
              <FaChartBar className="text-2xl text-green-500" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={projectTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="valeur" stroke="#22c55e" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Deuxième rangée : Graphique en secteurs + Carte de répartition */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {/* Graphique en secteurs (statuts des projets) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">Statuts des projets</h3>
              <FaChartBar className="text-2xl text-purple-500" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={projectStatus}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {projectStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Carte de répartition des contenus */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4">Répartition des contenus</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Projets</span>
                  <span>45%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '45%' }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="bg-blue-600 h-2 rounded-full"
                  ></motion.div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Services</span>
                  <span>30%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '30%' }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="bg-purple-600 h-2 rounded-full"
                  ></motion.div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Équipe</span>
                  <span>15%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '15%' }}
                    transition={{ duration: 1, delay: 0.7 }}
                    className="bg-green-600 h-2 rounded-full"
                  ></motion.div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Autres</span>
                  <span>10%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '10%' }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="bg-orange-600 h-2 rounded-full"
                  ></motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Grille des pages */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pages.map((page, index) => (
            <motion.div
              key={page.name}
              custom={index}
              initial="hidden"
              animate="visible"
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="text-3xl text-blue-600 mr-3">{page.icon}</div>
                  <h3 className="text-xl font-bold text-gray-800">{page.name}</h3>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 mt-4">
                  <Link
                    to={page.to}
                    className="flex-1 text-center px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-300 font-medium"
                  >
                    Voir la page
                  </Link>
                  <Link
                    to={page.addTo}
                    className="flex-1 text-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-medium shadow-md hover:shadow-lg"
                  >
                    Ajouter
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bouton de déconnexion (optionnel) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <Link
            to="/logout"
            className="inline-flex items-center px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors duration-300"
          >
            Déconnexion
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;

