import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaArrowUp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock
} from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Variantes d'animation pour les éléments
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <footer className="relative bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-700 pt-20 pb-10 border-t border-gray-200">
      {/* Bouton retour en haut avec animation */}
      <motion.button
        onClick={scrollToTop}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-colors duration-300 z-10"
        aria-label="Retour en haut"
      >
        <FaArrowUp size={14} />
      </motion.button>

      <div className="container mx-auto px-6">
        {/* GRID PRINCIPAL avec animations au scroll */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16"
        >
          {/* À PROPOS */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-3xl font-bold mb-6 text-gray-800 tracking-wide">
              BIM <span className="text-blue-600">professionnel</span>
            </h3>
            <p className="leading-relaxed mb-6 text-gray-600">
              Bureau d'études multidisciplinaire spécialisé en ingénierie,
              architecture et transformation digitale. Nous optimisons vos
              projets avec des solutions innovantes.
            </p>
            <div className="flex gap-3">
              {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube].map(
                (Icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ scale: 1.15, backgroundColor: "#2563eb", color: "#fff" }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:text-white transition-colors duration-300"
                  >
                    <Icon size={14} />
                  </motion.a>
                )
              )}
            </div>
          </motion.div>

          {/* LIENS RAPIDES */}
          <motion.div variants={fadeInUp}>
            <h4 className="text-gray-800 text-lg font-semibold mb-6 pb-2 border-b border-gray-300">
              Liens Rapides
            </h4>
            <ul className="space-y-3">
              {[
                { name: "Accueil", path: "/" },
                { name: "Services", path: "/services" },
                { name: "Projets", path: "/projets" },
                { name: "Notre Bureau", path: "/bureau" },
                { name: "Contact", path: "/contact" },
              ].map((link, i) => (
                <motion.li key={i} whileHover={{ x: 5 }}>
                  <Link
                    to={link.path}
                    className="text-gray-600 hover:text-blue-600 transition duration-300"
                  >
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* SERVICES */}
          <motion.div variants={fadeInUp}>
            <h4 className="text-gray-800 text-lg font-semibold mb-6 pb-2 border-b border-gray-300">
              Nos Services
            </h4>
            <ul className="space-y-3">
              {[
                { name: "Architecture & BIM", path: "/architecture" },
                { name: "BTP & Génie Civil", path: "/btp" },
                { name: "Transport & Infrastructures", path: "/transport" },
                { name: "Élevage Moderne", path: "/elevage" },
                { name: "Pisciculture", path: "/pisciculture" },
                { name: "Digitalisation", path: "/digitalisation" },
              ].map((service, i) => (
                <motion.li key={i} whileHover={{ x: 5 }}>
                  <Link
                    to={service.path}
                    className="text-gray-600 hover:text-blue-600 transition duration-300"
                  >
                    {service.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* CONTACT */}
          <motion.div variants={fadeInUp}>
            <h4 className="text-gray-800 text-lg font-semibold mb-6 pb-2 border-b border-gray-300">
              Contact
            </h4>
            <ul className="space-y-4 text-gray-600">
              <motion.li className="flex items-start gap-3" whileHover={{ x: 5 }}>
                <FaMapMarkerAlt className="text-blue-600 mt-1" />
                <span>
                  123 Avenue de l'Innovation <br />
                  75001 Kinshasa, DRC
                </span>
              </motion.li>
              <motion.li className="flex items-center gap-3" whileHover={{ x: 5 }}>
                <FaPhoneAlt className="text-blue-600" />
                <a href="tel:+243123456789" className="hover:text-blue-600 transition">
                  +243 1 23 45 67 89
                </a>
              </motion.li>
              <motion.li className="flex items-center gap-3" whileHover={{ x: 5 }}>
                <FaEnvelope className="text-blue-600" />
                <a
                  href="mailto:contact@bimpro.fr"
                  className="hover:text-blue-600 transition"
                >
                  contact@bimpro.fr
                </a>
              </motion.li>
              <motion.li className="flex items-center gap-3" whileHover={{ x: 5 }}>
                <FaClock className="text-blue-600" />
                <span>Lun-Ven : 9h00 - 18h00</span>
              </motion.li>
            </ul>
          </motion.div>
        </motion.div>

        {/* BARRE INFÉRIEURE avec animations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="border-t border-gray-300 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600"
        >
          <p>© 2025 BIM Professionnel. Tous droits réservés.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            {[
              { name: "Mentions légales", path: "/mentions-legales" },
              { name: "Politique de confidentialité", path: "/politique-confidentialite" },
              { name: "Cookies", path: "/cookies" }
            ].map((item, i) => (
              <motion.div key={i} whileHover={{ scale: 1.05 }}>
                <Link to={item.path} className="hover:text-blue-600 transition">
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;