import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaCloud, FaChartLine, FaFileAlt, FaUsers, 
  FaProjectDiagram, FaMoneyBillWave, FaShieldAlt,
  FaMobile, FaRocket, FaRobot, FaEye, FaCheckCircle 
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import * as images from '../../assets/images';

const Digitalisation = () => {
  const features = [
    {
      icon: <FaProjectDiagram />,
      title: 'ERP Interne',
      description: 'Gestion intégrée de tous vos processus d\'entreprise',
      items: ['Gestion de projets', 'Ressources humaines', 'Achats', 'Stock']
    },
    {
      icon: <FaFileAlt />,
      title: 'Gestion Documentaire',
      description: 'Centralisation et sécurisation de tous vos documents',
      items: ['Plans techniques', 'Contrats', 'Rapports', 'Archives']
    },
    {
      icon: <FaUsers />,
      title: 'CRM Client',
      description: 'Relation client optimisée et suivi personnalisé',
      items: ['Gestion des contacts', 'Historique', 'Devis', 'Suivi satisfaction']
    },
    {
      icon: <FaChartLine />,
      title: 'Tableau de Bord',
      description: 'Analytics en temps réel pour une prise de décision éclairée',
      items: ['KPI projets', 'Performance', 'Budgets', 'Prévisions']
    },
    {
      icon: <FaMoneyBillWave />,
      title: 'Gestion Financière',
      description: 'Contrôle total de votre flux financier',
      items: ['Facturation', 'Paiements', 'Rapports financiers', 'Trésorerie']
    },
    {
      icon: <FaShieldAlt />,
      title: 'Sécurité & Conformité',
      description: 'Protection des données et conformité RGPD',
      items: ['Chiffrement', 'Sauvegardes', 'Audit', 'Conformité']
    }
  ];

  const benefits = [
    {
      icon: <FaRocket />,
      title: '+40% de productivité',
      description: 'Automatisation des tâches répétitives'
    },
    {
      icon: <FaEye />,
      title: 'Visibilité totale',
      description: 'Suivi en temps réel de vos projets'
    },
    {
      icon: <FaCheckCircle />,
      title: '0 erreur de saisie',
      description: 'Données centralisées et fiables'
    },
    {
      icon: <FaMobile />,
      title: 'Accès mobile',
      description: 'Gérez depuis n\'importe où'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
     {/* Hero Section Digitalisation avec deux images animées */}
<section className="relative h-[550px] flex items-center justify-center overflow-hidden">
  {/* Première image (gauche) */}
  <motion.div
    className="absolute top-0 left-0 w-1/2 h-full"
    animate={{ scale: [1, 1.1, 1] }}
    transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
  >
    <img
      src={images.real}
      alt="Digitalisation gauche"
      className="w-full h-full object-cover"
    />
  </motion.div>

  {/* Deuxième image (droite) */}
  <motion.div
    className="absolute top-0 right-0 w-1/2 h-full"
    animate={{ scale: [1, 1.15, 1] }}
    transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 2 }}
  >
    <img
      src={images.real1}
      alt="Digitalisation droite"
      className="w-full h-full object-cover"
    />
  </motion.div>

  {/* Overlay sombre pour la lisibilité */}
  <div className="absolute inset-0 bg-black/50"></div>

  {/* Contenu */}
  <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="inline-block p-4 bg-white/10 backdrop-blur-lg rounded-full mb-6"
    >
      <FaCloud className="text-4xl" />
    </motion.div>

    <motion.h1
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-5xl font-bold mb-6"
    >
      Transformation Digitale
    </motion.h1>

    <motion.p
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="text-xl mb-8"
    >
      Une solution complète pour digitaliser l'ensemble de vos processus d'ingénierie
    </motion.p>

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="flex flex-col sm:flex-row gap-4 justify-center"
    >
      <Link
        to="/contact"
        className="px-8 py-3 bg-white text-purple-600 rounded-lg hover:bg-gray-100 transition-colors duration-300 text-lg font-semibold"
      >
        Demander une démo
      </Link>
      <Link
        to="/dashboard"
        className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white hover:text-purple-900 transition-colors duration-300 text-lg font-semibold"
      >
        Voir le dashboard
      </Link>
    </motion.div>
  </div>
</section>


















































      {/* Benefits */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-2xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-purple-100">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-4"
          >
            Fonctionnalités de notre solution
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto"
          >
            Une plateforme tout-en-un pour gérer l'intégralité de votre activité
          </motion.p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              >
                <div className="text-4xl text-purple-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.items.map((item, i) => (
                    <li key={i} className="flex items-center text-gray-700">
                      <FaCheckCircle className="text-green-500 mr-2 text-sm" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">Dashboard Analytique</h2>
              <p className="text-lg text-gray-600 mb-6">
                Visualisez en temps réel la performance de vos projets, 
                suivez vos indicateurs clés et prenez des décisions éclairées.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                  <span>Projets actifs en temps réel</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                  <span>Revenus et charges mensuels</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mr-3"></div>
                  <span>Performance par département</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-orange-500 rounded-full mr-3"></div>
                  <span>Alertes et notifications</span>
                </div>
              </div>
              
              <Link 
                to="/dashboard"
                className="inline-block mt-8 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-300"
              >
                Accéder au dashboard
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://www.deutschebank.be/dam/belgium/fr/images/stage/numerisation-passe-vitesse-superieure.jpg" 
                alt="Dashboard Preview" 
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-purple-600 rounded-2xl opacity-20 blur-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-6"
          >
            Prêt à digitaliser votre entreprise ?
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl mb-8 max-w-2xl mx-auto"
          >
            Découvrez comment notre solution peut transformer votre façon de travailler
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-white text-purple-600 rounded-lg hover:bg-gray-100 transition-colors duration-300 text-lg font-semibold"
            >
              Planifier une démo
            </Link>
            <Link 
              to="/dashboard" 
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white hover:text-purple-900 transition-colors duration-300 text-lg font-semibold"
            >
              Voir le dashboard en direct
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Digitalisation;