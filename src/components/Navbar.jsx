import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { path: "/", label: "Accueil" },
      { path: "/about" , label: "about"}, 
    { path: "/services", label: "Services" },
    { path: "/projets", label: "Projets" },
    { path: "/realisations", label: "Réalisations" },
    { path: "/digitalisation", label: "Digitalisation" },
    { path: "/bureau", label: "Bureau" },
    { path: "/contact", label: "Contact" }
  
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center">

          {/* LOGO */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src="https://batico.be/content/uploads/2019/04/construction-maison-neuve.jpg"
              alt="bimp rofessionnel"
              className="h-10 w-10 rounded-md object-cover"
            />
            <span
              className={`font-bold text-xl tracking-wide ${
                scrolled ? "text-blue-800" : "text-white"
              }`}
            >
            bim  <span className="text-blue-500">professionnel</span>
            </span>
          </Link>

          {/* MENU DESKTOP */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative font-medium transition duration-300 ${
                    scrolled
                      ? "text-gray-700 hover:text-blue-600"
                      : "text-white hover:text-blue-200"
                  }`}
                >
                  {link.label}

                  {/* Active underline */}
                  {isActive && (
                    <motion.span
                      layoutId="underline"
                      className="absolute left-0 -bottom-1 w-full h-0.5 bg-blue-500"
                    />
                  )}
                </Link>
              );
            })}



            {/* Bouton Espace Client */}
            <Link
              to="/login"
              className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 shadow-md"
            >
              Connexion
            </Link>
          </div>

          {/* BOUTON MOBILE */}
          <button
            className={`md:hidden text-2xl ${
              scrolled ? "text-blue-800" : "text-white"
            }`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>



        {/* MENU MOBILE */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg rounded-b-xl"
            >
              <div className="flex flex-col p-6 space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="text-gray-700 hover:text-blue-600 font-medium transition"
                  >
                    {link.label}
                  </Link>
                ))}

                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg text-center hover:bg-blue-700 transition"
                >
                  Connexion
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </nav>
  );
};

export default Navbar;
