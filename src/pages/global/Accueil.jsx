import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaChartLine, FaUsers, FaProjectDiagram, FaLinkedin, FaTwitter, FaInstagram, FaStar, FaQuoteLeft } from 'react-icons/fa';
import * as images from '../../assets/images';



const Accueil = () => {
  const [selectedProject, setSelectedProject] = useState(null); // ✅ Déplacer ici

 const stats = [
  { icon: <FaProjectDiagram />, value: '250+', label: 'Projets réalisés' },
  { icon: <FaUsers />, value: '50+', label: 'Experts' },
  { icon: <FaChartLine />, value: '98%', label: 'Clients satisfaits' },
];

  const services = [
    {
      title: 'Architecture & BIM',
      description: 'Conception architecturale et modélisation BIM de pointe',
      image: 'https://batico.be/content/uploads/2019/04/construction-maison-neuve.jpg',
      link: '/services#architecture'
    },
    {
      title: 'BTP & Génie Civil',
      description: 'Études techniques et suivi de chantier',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1pnP_siplD7fp7Ib4d944GrIXwMr9VuIDbQ&s',
      link: '/services#btp'
    },
    {
      title: 'Transport & Infrastructures',
      description: 'Études routières et aménagement urbain',
      image: 'https://batico.be/content/uploads/2019/04/construction-maison-neuve.jpg',
      link: '/services#transport'
    },
    {
      title: 'Digitalisation',
      description: 'Solutions ERP, CRM et gestion de projet',
      image: 'https://batico.be/content/uploads/2019/04/construction-maison-neuve.jpg',
      link: '/digitalisation'
    }
  ];




const teamMembers = [
  {
    id: 1,
    name: 'Jean Dupont',
    position: 'Architecte BIM Manager',
    image: images.arch1 || 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    social: {
      linkedin: '#',
      twitter: '#',
    },
  },
  {
    id: 2,
    name: 'Marie Martin',
    position: 'Ingénieure Structure',
    image: images.arch10 || 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    social: {
      linkedin: '#',
      instagram: '#',
    },
  },
  {
    id: 3,
    name: 'Thomas Bernard',
    position: 'Chef de Projet Digital',
    image: images.arch11 || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    social: {
      linkedin: '#',
      twitter: '#',
    },
  },
  {
    id: 4,
    name: 'Sophie Dubois',
    position: 'Architecte d\'intérieur',
    image: images.arch13 || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    social: {
      instagram: '#',
      linkedin: '#',
    },
  },
];




const testimonials = [
  {
    id: 1,
    name: 'Jean Dupont',
    role: 'Directeur de projet, Bâtiment Moderne',
    content: 'BIM Professionnel a transformé notre façon de travailler. Leur expertise en modélisation 3D et leur accompagnement ont été déterminants pour la réussite de notre projet.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 2,
    name: 'Marie Martin',
    role: 'Architecte, Studio Design',
    content: 'Une équipe à l\'écoute et très professionnelle. Ils ont su digitaliser nos processus et nous faire gagner un temps précieux. Je recommande vivement !',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 3,
    name: 'Thomas Bernard',
    role: 'Ingénieur en chef, Groupe BTP',
    content: 'Leur approche multidisciplinaire nous a permis d\'avoir une vision globale de nos projets. Les résultats sont à la hauteur de nos attentes.',
    rating: 4,
    image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 4,
    name: 'Sophie Dubois',
    role: 'Chef de projet, Innovation Habitat',
    content: 'Un partenariat exemplaire. Ils ont su comprendre nos besoins et proposer des solutions innovantes qui ont dépassé nos espérances.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
  },
];


  return (
    <div className="min-h-screen">



  {/* Hero Section avec deux images animées et overlay sombre */}
<section className="relative min-h-screen flex items-center justify-center overflow-hidden">
  {/* Images de fond avec animation très légère */}
  <motion.div
    className="absolute top-0 left-0 w-1/2 h-full"
    animate={{ scale: [1, 1.05, 1] }}
    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
  >
    <img
      src={images.real || "https://via.placeholder.com/1920x1080"}
      alt="Hero left"
      className="w-full h-full object-cover"
    />
  </motion.div>
  <motion.div
    className="absolute top-0 right-0 w-1/2 h-full"
    animate={{ scale: [1, 1.05, 1] }}
    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
  >
    <img
      src={images.real1 || "https://via.placeholder.com/1920x1080"}
      alt="Hero right"
      className="w-full h-full object-cover"
    />
  </motion.div>

  {/* Overlay radial sophistiqué */}
  <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>

  {/* Contenu principal */}
  <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto py-20 md:py-0">
    <motion.h1
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight drop-shadow-lg"
    >
   Architecture, Innovation, Excellence
    </motion.h1>
    
    {/* Ligne décorative */}
    <motion.div
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="w-20 sm:w-24 h-1 bg-blue-400 mx-auto mb-6"
    />

    <motion.p
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="text-base sm:text-lg md:text-xl mb-8 max-w-3xl mx-auto drop-shadow px-4"
    >
      Bureau d'études multidisciplinaire spécialisé dans l'ingénierie
      et la transformation digitale
    </motion.p>

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="flex flex-col sm:flex-row gap-4 justify-center items-center"
    >
      <Link
        to="/adminDashboard"
        className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition transform hover:scale-105 shadow-lg text-base sm:text-lg font-semibold"
      >
        Voir Admin
      </Link>
      <Link
        to="/contact"
        className="w-full sm:w-auto px-6 py-3 border-2 border-white text-white rounded-full hover:bg-white hover:text-blue-900 transition transform hover:scale-105 text-base sm:text-lg font-semibold"
      >
        Contactez-nous
      </Link>
    </motion.div>
  </div>

  {/* Statistiques élégantes - cachées sur mobile pour plus d'espace, ou adaptées */}
  <div className="absolute bottom-6 left-0 right-0 z-10 hidden md:block">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
            className="backdrop-blur-md bg-white/10 rounded-2xl p-6 text-white text-center border border-white/20 shadow-xl"
          >
            <div className="text-4xl mb-2 text-blue-300">{stat.icon}</div>
            <div className="text-3xl font-bold mb-1">{stat.value}</div>
            <div className="text-sm uppercase tracking-wider opacity-80">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>

  {/* Version mobile des statistiques (plus compacte) - optionnel */}
  <div className="absolute bottom-4 left-0 right-0 z-10 md:hidden">
    <div className="container mx-auto px-4">
      <div className="flex flex-wrap justify-center gap-3">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
            className="backdrop-blur-md bg-white/10 rounded-xl px-4 py-2 text-white text-center border border-white/20 shadow-lg"
          >
            <div className="text-xl mb-1 text-blue-300">{stat.icon}</div>
            <div className="text-lg font-bold">{stat.value}</div>
            <div className="text-xs opacity-80">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
</section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">Notre Vision</h2>
              <p className="text-lg text-gray-600 mb-4">
                Révolutionner le secteur de l'ingénierie en intégrant les technologies
                digitales pour des projets plus intelligents et durables.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Nous ne faisons pas que des plans. Nous concevons, optimisons,
                digitalisons et gérons les projets intelligemment.
              </p>
              <Link
                to="/bureau"
                className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700"
              >
                En savoir plus <FaArrowRight className="ml-2" />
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
                src="https://batico.be/content/uploads/2019/04/construction-maison-neuve.jpg"
                alt="Notre Vision"
                className="rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-6 rounded-lg">
                <p className="text-2xl font-bold">15+</p>
                <p>Années d'expérience</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Clés */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12"
          >
            Nos Services Clés
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-lg shadow-lg"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
                  <div className="p-6 text-white">
                    <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                    <p className="text-sm mb-4">{service.description}</p>
                    <Link
                      to={service.link}
                      className="inline-flex items-center text-blue-400 hover:text-blue-300"
                    >
                      Découvrir <FaArrowRight className="ml-2" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* Projets Récents */}
      <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-blue-100 text-gray-800">
        <div className="container mx-auto px-6">

          {/* TITRE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-800">
              Projets Récents
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              Découvrez quelques-unes de nos réalisations
            </p>
          </motion.div>

          {/* GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Projet 1 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="relative group overflow-hidden rounded-xl shadow-lg"
            >
              <img
                src={images.projet3}
                alt="Tour Horizons"
                className="w-full h-80 object-cover transform group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-blue-700/80 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <div className="text-center text-white px-4">
                  <h3 className="text-2xl font-bold mb-2">Tour Horizons</h3>
                  <p className="mb-4">Architecture & BIM</p>
                  <button
                    onClick={() =>
                      setSelectedProject({
                        title: "Tour Horizons",
                        category: "Architecture & BIM",
                        image: images.projet3,
                        description:
                          "Tour moderne intégrant la technologie BIM pour une gestion optimisée du cycle de vie du bâtiment.",
                        details:
                          "Surface : 25 000 m² | Durée : 24 mois | Localisation : Paris | Client : Privé"
                      })
                    }
                    className="px-5 py-2 bg-white text-blue-700 rounded-lg font-semibold hover:bg-blue-50 transition"
                  >
                    Voir détails
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Projet 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative group overflow-hidden rounded-xl shadow-lg"
            >
              <img
                src={images.projet2}
                alt="Pont de la Liberté"
                className="w-full h-80 object-cover transform group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-green-600/80 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <div className="text-center text-white px-4">
                  <h3 className="text-2xl font-bold mb-2">Pont de la Liberté</h3>
                  <p className="mb-4">Génie Civil</p>
                  <button
                    onClick={() =>
                      setSelectedProject({
                        title: "Pont de la Liberté",
                        category: "Génie Civil",
                        image: images.projet2,
                        description:
                          "Construction d’un pont stratégique reliant deux zones urbaines majeures.",
                        details:
                          "Longueur : 350 m | Durée : 18 mois | Structure : Béton armé | Client : État"
                      })
                    }
                    className="px-5 py-2 bg-white text-green-600 rounded-lg font-semibold hover:bg-green-50 transition"
                  >
                    Voir détails
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Projet 3 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="relative group overflow-hidden rounded-xl shadow-lg"
            >
              <img
                src={images.projet1}
                alt="Échangeur de l'Est"
                className="w-full h-80 object-cover transform group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-orange-600/80 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <div className="text-center text-white px-4">
                  <h3 className="text-2xl font-bold mb-2">Échangeur de l'Est</h3>
                  <p className="mb-4">Infrastructure routière</p>
                  <button
                    onClick={() =>
                      setSelectedProject({
                        title: "Échangeur de l'Est",
                        category: "Infrastructure routière",
                        image: images.projet1,
                        description:
                          "Projet d’échangeur visant à fluidifier le trafic urbain et réduire les embouteillages.",
                        details:
                          "Surface : 15 ha | Durée : 20 mois | Client : Public | Type : Autoroute"
                      })
                    }
                    className="px-5 py-2 bg-white text-orange-600 rounded-lg font-semibold hover:bg-orange-50 transition"
                  >
                    Voir détails
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Bouton "Voir tous les projets" */}

          </div>
        </div>
      </section>





      {selectedProject && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl shadow-2xl max-w-4xl w-full overflow-hidden"
          >
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="w-full h-96 object-cover"
            />

            <div className="p-8">
              <h3 className="text-3xl font-bold text-blue-800 mb-2">
                {selectedProject.title}
              </h3>

              <p className="text-gray-500 mb-4">
                {selectedProject.category}
              </p>

              <p className="text-gray-700 mb-6">
                {selectedProject.description}
              </p>

              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <h4 className="font-semibold text-blue-700 mb-2">
                  Informations techniques
                </h4>
                <p className="text-gray-600">
                  {selectedProject.details}
                </p>
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Fermer
              </button>
            </div>
          </motion.div>
        </div>
      )}
<section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* En-tête de section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Notre Équipe</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
            Des experts passionnés à votre service pour concrétiser vos projets.
          </p>
        </motion.div>

        {/* Grille des membres */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {member.social.linkedin && (
                    <a
                      href={member.social.linkedin}
                      className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition"
                    >
                      <FaLinkedin size={16} />
                    </a>
                  )}
                  {member.social.twitter && (
                    <a
                      href={member.social.twitter}
                      className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-blue-400 hover:bg-blue-400 hover:text-white transition"
                    >
                      <FaTwitter size={16} />
                    </a>
                  )}
                  {member.social.instagram && (
                    <a
                      href={member.social.instagram}
                      className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-pink-600 hover:bg-pink-600 hover:text-white transition"
                    >
                      <FaInstagram size={16} />
                    </a>
                  )}
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-medium">{member.position}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bouton pour voir toute l'équipe */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/team"
            className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Voir toute l'équipe
          </Link>
        </motion.div>
      </div>
    </section>
  





    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Ce que disent nos clients
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
            Découvrez les retours d'expérience de ceux qui nous ont fait confiance pour leurs projets.
          </p>
        </motion.div>

        {/* Grille des témoignages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100"
            >
              {/* Icône de guillemet */}
              <div className="text-blue-500 mb-4">
                <FaQuoteLeft size={24} />
              </div>

              {/* Contenu */}
              <p className="text-gray-600 mb-4 italic">"{testimonial.content}"</p>

              {/* Étoiles */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`${
                      i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'
                    }`}
                    size={16}
                  />
                ))}
              </div>

              {/* Auteur */}
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-blue-500"
                />
                <div>
                  <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lien vers plus d'avis (optionnel) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
        </motion.div>
      </div>
    </section>
      {/* Call to Action */}
      {/* Call to Action */}
      <section
        className="relative py-20 text-white"
        style={{
          backgroundImage: `url(${images.projetE})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
    {/* Call to Action avec deux images animées */}
<section className="relative py-20 overflow-hidden">
  {/* Première image (gauche) */}
  <motion.div
    className="absolute top-0 left-0 w-1/2 h-full"
    animate={{ scale: [1, 1.05, 1] }}
    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
  >
    <img
      src={images.projet1}
      alt="Projet gauche"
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
      alt="Projet droite"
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
      Prêt à donner vie à vos projets ?
    </motion.h2>

    <motion.p
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      viewport={{ once: true }}
      className="text-xl mb-12 max-w-2xl mx-auto"
    >
      Contactez-nous dès aujourd'hui pour discuter de vos besoins et découvrir comment nous pouvons vous aider.
    </motion.p>

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: true }}
      className="flex flex-col sm:flex-row gap-4 justify-center"
    >
      <Link
        to="/devis"
        className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-blue-600 transition-all duration-300 text-lg font-semibold"
      >
        Demander un devis
      </Link>
      <Link
        to="/projets"
        className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-gray-100 transition-all duration-300 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
      >
        Voir tous les projets
      </Link>
    </motion.div>
  </div>
</section>






















      </section>
    </div>
  );
};

export default Accueil;