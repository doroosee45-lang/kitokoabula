import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaBuilding, FaRoad, FaTractor, FaFish, FaLaptop, FaArrowRight, } from 'react-icons/fa';
import { Link } from 'react-router-dom'; // Ajoutez cette ligne
import * as images from '../../assets/images';
import { FaBullseye, FaRocket, FaHandshake, } from 'react-icons/fa';



const Services = () => {
  const [activeTab, setActiveTab] = useState(0);

  const services = [
    {
      id: 'architecture',
      icon: <FaBuilding />,
      title: 'Architecture & BIM',
      description: 'Conception architecturale de pointe intégrant les technologies BIM pour une efficacité optimale.',
      features: [
        'Conception architecturale sur mesure',
        'Modélisation BIM (Building Information Modeling)',
        'Plans 2D/3D détaillés',
        'Estimation budgétaire précise',
        'Rendu photoréaliste',
        'Coordination technique'
      ],
      image: 'https://www.autodesk.com/blogs/construction/wp-content/uploads/2024/04/construction-phase-what-is-it.jpg',
      color: 'from-blue-600 to-blue-800'
    },
    {
      id: 'btp',
      icon: <FaBuilding />,
      title: 'BTP & Génie Civil',
      description: 'Expertise technique complète pour vos projets de construction et d\'infrastructure.',
      features: [
        'Études techniques approfondies',
        'Calcul de structures',
        'Suivi de chantier',
        'Métré et devis quantitatifs',
        'Études de sol',
        'Conception parasismique'
      ],
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6BqR5W4-TDsuMvmZ8Xhnl74kndpHiXKItNg&s',
      color: 'from-green-600 to-green-800'
    },
    {
      id: 'transport',
      icon: <FaRoad />,
      title: 'Transport & Infrastructures',
      description: 'Solutions innovantes pour la mobilité et l\'aménagement du territoire.',
      features: [
        'Études routières',
        'Aménagement urbain',
        'Planification de trafic',
        'Études de circulation',
        'Signalisation',
        'Éclairage public'
      ],
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0UAA0mZUVXhK-m4mjddlGnWigPG8wJbWBtQ&s',
      color: 'from-orange-600 to-orange-800'
    },
    {
      id: 'elevage',
      icon: <FaTractor />,
      title: 'Élevage Moderne',
      description: 'Conception de fermes intelligentes et optimisation de la production animale.',
      features: [
        'Conception de fermes modernes',
        'Gestion numérique du bétail',
        'Optimisation de la production',
        'Systèmes d\'alimentation automatisés',
        'Contrôle environnemental',
        'Traçabilité'
      ],
      image: 'https://www.technic-online.fr/img/cms/AdobeStock_234941845.jpg',
      color: 'from-yellow-600 to-yellow-800'
    },
    {
      id: 'pisciculture',
      icon: <FaFish />,
      title: 'Pisciculture',
      description: 'Expertise en aquaculture durable et systèmes automatisés.',
      features: [
        'Conception de bassins',
        'Étude de qualité d\'eau',
        'Systèmes automatisés',
        'Gestion de l\'oxygénation',
        'Systèmes de filtration',
        'Monitoring en temps réel'
      ],
      image: 'https://www.fao.org/fishery/docs/CDrom/FAO_Training/FAO_Training/General/x6708f/GR62.GIF',
      color: 'from-cyan-600 to-cyan-800'
    },
    {
      id: 'digital',
      icon: <FaLaptop />,
      title: 'Digitalisation',
      description: 'Transformation digitale de vos processus et solutions sur mesure.',
      features: [
        'ERP interne',
        'Gestion de projets',
        'CRM client',
        'Tableau de bord analytique',
        'Suivi de budgets',
        'Gestion documentaire'
      ],
      image: 'https://www.mobilitas.org/wp-content/uploads/2021/05/histoire-de-mots-numerisation_mobilitas.jpg',
      color: 'from-purple-600 to-purple-800'
    }
  ];
  const items = [
    {
      title: 'Expertise Multidisciplinaire',
      description: 'Une équipe d\'experts dans différents domaines pour une approche globale de vos projets.',
      icon: <FaBullseye className="text-4xl text-blue-600" />,
    },
    {
      title: 'Innovation Digitale',
      description: 'Intégration des dernières technologies pour des solutions intelligentes et connectées.',
      icon: <FaRocket className="text-4xl text-purple-600" />,
    },
    {
      title: 'Accompagnement Personnalisé',
      description: 'Un suivi dédié et des solutions sur mesure adaptées à vos besoins spécifiques.',
      icon: <FaHandshake className="text-4xl text-green-600" />,
    },
  ];
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' },
    }),
  };

  return (
    <div className="min-h-screen pt-20">


      {/* Hero Section avec deux images de fond animées et overlay sombre */}
      <section className="relative h-[550px] flex items-center justify-center overflow-hidden">
        {/* Première image (gauche) */}
        <motion.div
          className="absolute top-0 left-0 w-1/2 h-full"
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <img
            src={images.real}  // Remplacez par votre image de gauche
            alt="Hero left"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Deuxième image (droite) */}
        <motion.div
          className="absolute top-0 right-0 w-1/2 h-full"
          animate={{
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <img
            src={images.real} // Remplacez par votre image de droite
            alt="Hero right"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Overlay sombre (noir semi-transparent) pour la lisibilité */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Contenu texte */}
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-4"
          >
            Nos services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl max-w-2xl mx-auto"
          >
            Nous vous proposont des services au pointe pour l'environnement clés
          </motion.p>
        </div>
      </section>

















































      {/* Navigation des services */}
      <section className="py-10 bg-gray-50 sticky top-16 z-40 shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {services.map((service, index) => (
              <button
                key={service.id}
                onClick={() => setActiveTab(index)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${activeTab === index
                    ? `bg-gradient-to-r ${service.color} text-white shadow-lg scale-105`
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
              >
                <span className="text-xl">{service.icon}</span>
                <span className="font-medium">{service.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Détail du service sélectionné */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
          >
            <div>
              <div className={`inline-block p-4 rounded-2xl bg-gradient-to-r ${services[activeTab].color} text-white text-4xl mb-6`}>
                {services[activeTab].icon}
              </div>
              <h2 className="text-4xl font-bold mb-4">{services[activeTab].title}</h2>
              <p className="text-xl text-gray-600 mb-8">{services[activeTab].description}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {services[activeTab].features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="flex items-start space-x-2"
                  >
                    <div className={`mt-1 w-2 h-2 rounded-full bg-gradient-to-r ${services[activeTab].color}`}></div>
                    <span className="text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>

              {/* Boutons d'action */}
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className={`inline-flex items-center px-6 py-3 bg-gradient-to-r ${services[activeTab].color} text-white rounded-lg hover:opacity-90 transition-opacity duration-300 text-lg font-semibold`}
                >
                  Demander un devis <FaArrowRight className="ml-2" />
                </Link>
                <Link
                  to={`/${services[activeTab].id}`}
                  className="inline-flex items-center px-6 py-3 bg-white text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-opacity duration-300 text-lg font-semibold"
                >
                  Voir les réalisations
                </Link>
              </div>
            </div>

            <div className="relative">
              <img
                src={services[activeTab].image}
                alt={services[activeTab].title}
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className={`absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-r ${services[activeTab].color} rounded-2xl opacity-20 blur-2xl`}></div>
              <div className={`absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-r ${services[activeTab].color} rounded-2xl opacity-20 blur-2xl`}></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section "Pourquoi nous choisir" */}<section className="py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
        <div className="container mx-auto px-4">
          {/* Titre avec ligne décorative */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Pourquoi Nous Choisir ?
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
            <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
              Découvrez ce qui fait notre différence et notre engagement envers l'excellence.
            </p>
          </motion.div>

          {/* Grille des cartes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {items.map((item, index) => (
              <motion.div
                key={index}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={cardVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-blue-100"
              >
                <div className="flex justify-center mb-6">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="w-20 h-20 flex items-center justify-center rounded-full bg-gradient-to-br from-blue-50 to-purple-50 group-hover:from-blue-100 group-hover:to-purple-100"
                  >
                    {item.icon}
                  </motion.div>
                </div>
                <h3 className="text-xl font-bold text-center mb-3 text-gray-800">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>






      {/* Call to Action - Page Services */}
<section className="relative py-20 overflow-hidden">
  {/* Première image (gauche) */}
  <motion.div
    className="absolute top-0 left-0 w-1/2 h-full"
    animate={{ scale: [1, 1.05, 1] }}
    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
  >
    <img
      src={images.projet1 }
      alt="Service gauche"
      className="w-full h-full object-cover"
    />
  </motion.div>

  {/* Deuxième image (droite) */}
  <motion.div
    className="absolute top-0 right-0 w-1/2 h-full"
    animate={{ scale: [1, 1.05, 1] }}
    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
  >
    <img
      src={images.projet2}
      alt="Service droite"
      className="w-full h-full object-cover"
    />
  </motion.div>

  {/* Overlay sombre commun */}
  <div className="absolute inset-0 bg-black/60"></div>

  {/* Contenu */}
  <div className="relative z-10 container mx-auto px-4 text-center text-white">
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="text-4xl font-bold mb-6"
    >
      Prêt à concrétiser votre projet ?
    </motion.h2>
    <motion.p
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      viewport={{ once: true }}
      className="text-xl mb-8 max-w-2xl mx-auto"
    >
      Nos experts sont à votre écoute pour vous proposer des solutions sur mesure.
    </motion.p>
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: true }}
      className="flex flex-col sm:flex-row gap-4 justify-center"
    >
      <Link
        to="/plan"
        className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-blue-600 transition-all duration-300 text-lg font-semibold"
      >
        Consulter nos plan
      </Link>
      <Link
        to="/services"
        className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-gray-100 transition-all duration-300 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
      >
        Découvrir nos services
      </Link>
    </motion.div>
  </div>
</section>
    </div>
  );
};

export default Services;