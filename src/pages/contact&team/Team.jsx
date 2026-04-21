import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaLinkedin, FaTwitter, FaInstagram, FaGithub,
  FaTimes, FaEnvelope, FaPhone, FaMapMarkerAlt,
  FaBriefcase, FaGraduationCap, FaPlus,
} from 'react-icons/fa';
import * as images from '../../assets/images';
import { useTeam } from '../../components/contexts/Teamcontext';

const Team = () => {
  const { members }          = useTeam();
  const navigate             = useNavigate();
  const [selectedMember, setSelectedMember] = useState(null);
  const [modalOpen, setModalOpen]           = useState(false);

  const openModal = (member) => { setSelectedMember(member); setModalOpen(true); };
  const closeModal = () => {
    setModalOpen(false);
    setTimeout(() => setSelectedMember(null), 300);
  };

  return (
    <div className="min-h-screen bg-white">

      {/* ── Hero ── */}
      <section className="relative h-[550px] flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 w-1/2 h-full"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}>
          <img src={images.arch1} alt="Team left" className="w-full h-full object-cover" />
        </motion.div>
        <motion.div
          className="absolute top-0 right-0 w-1/2 h-full"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 2 }}>
          <img src={images.arch10} alt="Team right" className="w-full h-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-4">
            Notre Équipe
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl max-w-2xl mx-auto mb-8">
            Des experts passionnés à votre service
          </motion.p>
    
        </div>
      </section>

      {/* ── Introduction ── */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
            className="text-4xl font-bold text-gray-800 mb-4">
            Des professionnels de haut niveau
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-6" />
          <motion.p
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}
            className="text-lg text-gray-600 max-w-3xl mx-auto">
            Notre équipe pluridisciplinaire combine expertise technique, créativité et vision digitale
            pour mener à bien vos projets les plus ambitieux.
          </motion.p>
        </div>
      </section>

      {/* ── Barre action ── */}
      <div className="container mx-auto px-4 mb-6 flex justify-between items-center">
        <p className="text-gray-500 text-sm">
          {members.length} membre{members.length > 1 ? 's' : ''} dans l'équipe
        </p>
        <button
          onClick={() => navigate('/addteam')}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600
            text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700
            transition-all shadow hover:shadow-lg transform hover:-translate-y-0.5">
          <FaPlus size={14} /> Ajouter un membre
        </button>
      </div>

      {/* ── Grille des membres ── */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {members.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden group cursor-pointer relative"
                onClick={() => openModal(member)}>

                {/* Badge Nouveau */}
                {member.id > 4 && (
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2 py-1 bg-green-500 text-white rounded-full text-xs font-bold shadow animate-pulse">
                      Nouveau
                    </span>
                  </div>
                )}

                <div className="relative h-72 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white
                    translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-sm">{member.shortDesc}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-3 text-sm">{member.position}</p>
                  <div className="flex gap-3 justify-start">
                    {member.social?.linkedin && (
                      <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        className="text-gray-400 hover:text-blue-600 transition">
                        <FaLinkedin size={18} />
                      </a>
                    )}
                    {member.social?.twitter && (
                      <a href={member.social.twitter} target="_blank" rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        className="text-gray-400 hover:text-sky-500 transition">
                        <FaTwitter size={18} />
                      </a>
                    )}
                    {member.social?.instagram && (
                      <a href={member.social.instagram} target="_blank" rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        className="text-gray-400 hover:text-pink-500 transition">
                        <FaInstagram size={18} />
                      </a>
                    )}
                    {member.social?.github && (
                      <a href={member.social.github} target="_blank" rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        className="text-gray-400 hover:text-gray-900 transition">
                        <FaGithub size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Call to Action ── */}
      <section className="relative py-20 overflow-hidden">
        <motion.div className="absolute top-0 left-0 w-1/2 h-full"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}>
          <img src={images.arch14} alt="CTA left" className="w-full h-full object-cover" />
        </motion.div>
        <motion.div className="absolute top-0 right-0 w-1/2 h-full"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 2 }}>
          <img src={images.arch12} alt="CTA right" className="w-full h-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <motion.h2
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
            className="text-4xl font-bold mb-6">
            Vous souhaitez rejoindre l'aventure ?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}
            className="text-xl mb-8 max-w-2xl mx-auto">
            Nous recrutons des talents passionnés. Envoyez-nous votre candidature !
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-xl
                hover:bg-white hover:text-blue-600 transition-all duration-300 text-lg font-semibold">
              Postuler
            </Link>
            <Link to="/services"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-xl
                hover:bg-gray-100 transition-all duration-300 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Découvrir nos services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ══ Modal profil ══ */}
      <AnimatePresence>
        {modalOpen && selectedMember && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
            onClick={closeModal}>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }} transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}>
              <div className="relative">
                <button onClick={closeModal}
                  className="absolute top-4 right-4 z-10 p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors">
                  <FaTimes className="text-gray-600" />
                </button>
                <div className="grid grid-cols-1 md:grid-cols-3">
                  {/* Photo */}
                  <div className="h-64 md:h-full md:col-span-1">
                    <img
                      src={selectedMember.image}
                      alt={selectedMember.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  {/* Détails */}
                  <div className="p-6 md:col-span-2">
                    <h2 className="text-3xl font-bold text-gray-800 mb-1">{selectedMember.name}</h2>
                    <p className="text-blue-600 font-semibold text-lg mb-4">{selectedMember.position}</p>
                    <p className="text-gray-700 mb-3">{selectedMember.bio}</p>
                    {selectedMember.fullDesc && (
                      <p className="text-gray-600 mb-5 text-sm">{selectedMember.fullDesc}</p>
                    )}

                    {/* Compétences */}
                    {selectedMember.skills?.length > 0 && (
                      <div className="mb-5">
                        <h3 className="text-base font-semibold text-gray-800 mb-2 flex items-center gap-2">
                          <FaBriefcase className="text-blue-600" /> Compétences
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedMember.skills.map((skill, i) => (
                            <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Infos */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5 text-sm">
                      {selectedMember.email && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <FaEnvelope className="text-blue-600 flex-shrink-0" />
                          <a href={`mailto:${selectedMember.email}`} className="hover:text-blue-600 truncate">
                            {selectedMember.email}
                          </a>
                        </div>
                      )}
                      {selectedMember.phone && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <FaPhone className="text-blue-600 flex-shrink-0" />
                          <a href={`tel:${selectedMember.phone}`} className="hover:text-blue-600">
                            {selectedMember.phone}
                          </a>
                        </div>
                      )}
                      {selectedMember.location && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <FaMapMarkerAlt className="text-blue-600 flex-shrink-0" />
                          <span>{selectedMember.location}</span>
                        </div>
                      )}
                      {selectedMember.education && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <FaGraduationCap className="text-blue-600 flex-shrink-0" />
                          <span>{selectedMember.education}</span>
                        </div>
                      )}
                    </div>

                    {/* Réseaux */}
                    <div className="flex gap-4">
                      {selectedMember.social?.linkedin && (
                        <a href={selectedMember.social.linkedin} target="_blank" rel="noopener noreferrer"
                          className="text-gray-400 hover:text-blue-600 transition">
                          <FaLinkedin size={24} />
                        </a>
                      )}
                      {selectedMember.social?.twitter && (
                        <a href={selectedMember.social.twitter} target="_blank" rel="noopener noreferrer"
                          className="text-gray-400 hover:text-sky-500 transition">
                          <FaTwitter size={24} />
                        </a>
                      )}
                      {selectedMember.social?.instagram && (
                        <a href={selectedMember.social.instagram} target="_blank" rel="noopener noreferrer"
                          className="text-gray-400 hover:text-pink-500 transition">
                          <FaInstagram size={24} />
                        </a>
                      )}
                      {selectedMember.social?.github && (
                        <a href={selectedMember.social.github} target="_blank" rel="noopener noreferrer"
                          className="text-gray-400 hover:text-gray-900 transition">
                          <FaGithub size={24} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Team;