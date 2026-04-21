import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaUsers, FaHeart, FaRocket, FaEye, FaBullseye } from 'react-icons/fa';
import * as images from '../../assets/images'; // Import de vos images (commentez si vous n'en avez pas encore)
import { Link } from 'react-router-dom';

// Fallback URLs (vous pouvez les remplacer par vos propres images plus tard)
const FALLBACK_IMAGES = {
  mission: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  vision: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80',
  ideologie: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  leadership1: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80',
  leadership2: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1976&q=80',
  leadership3: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  passion: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  envie: 'https://images.unsplash.com/photo-1517048676738-d65ab93732f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  hero: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
};

const About = () => {
  // Mission & Vision
  const missionVision = [
    {
      icon: <FaBullseye className="text-4xl text-blue-600" />,
      title: 'Notre Mission',
      description: "Accompagner nos clients dans la réalisation de leurs projets d'ingénierie en apportant des solutions innovantes, durables et digitales, tout en garantissant une qualité d'exécution irréprochable.",
      image: images.real || FALLBACK_IMAGES.mission, // Fallback si images.real est undefined
      color: 'blue',
    },
    {
      icon: <FaEye className="text-4xl text-purple-600" />,
      title: 'Notre Vision',
      description: "Devenir le leader africain de l'ingénierie multidisciplinaire et de la transformation digitale, en plaçant l'humain et la technologie au cœur de notre démarche.",
      image: images.real || FALLBACK_IMAGES.vision,
      color: 'purple',
    },
  ];

  // Idéologie
  const ideologie = {
    title: 'Notre Idéologie',
    content:
      "Nous croyons en une ingénierie responsable, éthique et inclusive. Chaque projet est une opportunité de repousser les limites, d'innover et de créer un impact positif sur la société et l'environnement. Notre approche est guidée par la transparence, la collaboration et l'excellence.",
    image: images.arch1 || FALLBACK_IMAGES.ideologie,
  };

  // Leadership
  const leadership = [
    {
      name: 'Jean KABILA',
      role: 'Fondateur & CEO',
      quote: "L'ingénierie n'est pas seulement une science, c'est un art de construire le futur.",
      image: images.arch1 || FALLBACK_IMAGES.leadership1,
    },
    {
      name: 'Marie NZINGA',
      role: 'Directrice Technique',
      quote: "La technologie doit être au service de l'humain. C'est notre boussole.",
      image: images.arch1 || FALLBACK_IMAGES.leadership2,
    },
    {
      name: 'Paul MBEMBA',
      role: 'Directeur Innovation',
      quote: 'Chaque défi est une chance de créer quelque chose de nouveau.',
      image: images.arch1 || FALLBACK_IMAGES.leadership3,
    },
  ];

  // Passion
  const passion = {
    title: 'Notre Passion',
    description:
      "Nous sommes animés par la passion de l'excellence et du détail. Chaque projet est une aventure humaine et technique que nous vivons avec intensité. Notre équipe met tout son cœur pour transformer vos idées en réalités concrètes.",
    image: images.arch1 || FALLBACK_IMAGES.passion,
  };

  // Envie
  const envie = {
    title: 'Notre Envie',
    description:
      "Nous avons l'envie irrépressible de repousser les frontières, d'explorer de nouveaux horizons et de bâtir ensemble un monde plus durable et connecté. Rejoignez-nous dans cette aventure !",
    image: images.arch1 || FALLBACK_IMAGES.envie,
  };

  // Fonction pour gérer les erreurs de chargement d'image
  const handleImageError = (e, fallbackSrc) => {
    e.target.onerror = null; // Évite une boucle infinie
    e.target.src = fallbackSrc;
  };

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section avec deux images de fond animées et overlay sombre */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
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
            A propos de nous
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl max-w-2xl mx-auto"
          >
            Découvrez qui en sommes nous, ce qui nous anime et comment nous construisons l'avenir.
          </motion.p>
        </div>
      </section>








      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {missionVision.map((item, index) => {
              // Définition des couleurs de gradient en fonction de item.color
              const gradientFrom = item.color === 'blue' ? 'from-blue-900/80' : 'from-purple-900/80';
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-3xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-500"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      onError={(e) => handleImageError(e, FALLBACK_IMAGES[item.color === 'blue' ? 'mission' : 'vision'])}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${gradientFrom} to-transparent`}></div>
                    <div className="absolute bottom-6 left-6 text-white">
                      <div className="text-6xl mb-2">{item.icon}</div>
                      <h2 className="text-3xl font-bold">{item.title}</h2>
                    </div>
                  </div>
                  <div className="p-8">
                    <p className="text-gray-700 leading-relaxed text-lg">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Idéologie */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Notre Idéologie</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <FaQuoteLeft className="text-6xl text-blue-200 absolute -top-4 -left-4" />
                <p className="text-xl text-gray-700 leading-relaxed relative z-10 p-8 bg-white rounded-2xl shadow-lg">
                  {ideologie.content}
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={ideologie.image}
                alt="Idéologie"
                className="rounded-2xl shadow-xl w-full h-80 object-cover"
                onError={(e) => handleImageError(e, FALLBACK_IMAGES.ideologie)}
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl opacity-20 blur-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Notre Leadership</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((leader, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => handleImageError(e, FALLBACK_IMAGES[`leadership${index + 1}`])}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/90 to-transparent">
                    <p className="text-sm italic">{leader.quote}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{leader.name}</h3>
                  <p className="text-blue-600 font-semibold">{leader.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Passion & Envie (côte à côte) */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Passion */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={passion.image}
                  alt="Passion"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => handleImageError(e, FALLBACK_IMAGES.passion)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-900/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <FaHeart className="text-5xl mb-2" />
                  <h2 className="text-3xl font-bold">{passion.title}</h2>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-700 leading-relaxed text-lg">{passion.description}</p>
              </div>
            </motion.div>

            {/* Envie */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={envie.image}
                  alt="Envie"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => handleImageError(e, FALLBACK_IMAGES.envie)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <FaRocket className="text-5xl mb-2" />
                  <h2 className="text-3xl font-bold">{envie.title}</h2>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-700 leading-relaxed text-lg">{envie.description}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      
      {/* Call to Action avec deux images animées */}{/* Call to Action avec deux images animées */}
      <section className="relative py-20 overflow-hidden">
        {/* Première image (gauche) */}
        <motion.div
          className="absolute top-0 left-0 w-1/2 h-full"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        >
          <img
            src={images.projet1 || "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"}
            alt="Bureau d'études gauche"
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
            src={images.projet2 || "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1374&q=80"}
            alt="Bureau d'études droite"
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
            Prêt à construire l'avenir avec nous ?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl mb-8 max-w-2xl mx-auto"
          >
            Rejoignez une équipe passionnée et donnez vie à vos projets les plus ambitieux.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/bureau"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-blue-600 transition-all duration-300 text-lg font-semibold"
            >
              Voir notre bureau
            </Link>
            <Link
              to="/plan"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-gray-100 transition-all duration-300 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Demander un plan
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;