import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaLinkedin, FaTwitter, FaEnvelope, FaPlus, FaTrash, FaTimes } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import * as images from '../../assets/images';
import { useBureau } from '../../components/contexts/BureauContext';

const Bureau = () => {
  const navigate = useNavigate();
  const { team, deleteMembre } = useBureau();

  const [confirmDelete, setConfirmDelete] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);

  const handleDelete = (id) => {
    deleteMembre(id);
    setConfirmDelete(null);
    setSelectedMember(null);
  };

  const certifications = [
    { name: 'ISO 9001:2015', description: 'Management de la qualité',    image: '/images/cert-1.jpg' },
    { name: 'ISO 14001',     description: 'Management environnemental',  image: '/images/cert-2.jpg' },
    { name: 'OPQIBI',        description: 'Qualification en ingénierie', image: '/images/cert-3.jpg' },
    { name: 'BIM Level 2',   description: 'Certification BIM',           image: '/images/cert-4.jpg' },
  ];

  const partners = [
    { name: 'Autodesk', logo: images.autodesk },
    { name: 'Bentley',  logo: '/images/partner-2.png' },
    { name: 'Trimble',  logo: '/images/partner-3.png' },
    { name: 'Esri',     logo: '/images/partner-4.png' },
  ];

  return (
    <div className="min-h-screen pt-20">

      {/* ── Hero ── */}
      <section className="relative h-[550px] flex items-center justify-center overflow-hidden">
        <motion.div className="absolute top-0 left-0 w-1/2 h-full"
          animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}>
          <img src={images.real} alt="Hero left" className="w-full h-full object-cover" />
        </motion.div>
        <motion.div className="absolute top-0 right-0 w-1/2 h-full"
          animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}>
          <img src={images.real} alt="Hero right" className="w-full h-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-4">Notre Bureau</motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl max-w-2xl mx-auto">
            Une équipe d'experts passionnés à votre service
          </motion.p>
        </div>
      </section>

      {/* ── Organigramme ── */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12">Organigramme</motion.h2>

          <div className="relative">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-12">
              <div className="inline-block bg-blue-600 text-white px-8 py-4 rounded-2xl shadow-xl">
                <h3 className="text-2xl font-bold">Direction Générale</h3>
                <p>Mr Abula Kitoko</p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {[
                { name: 'Architecture & BIM', head: 'Thomas Bernard', color: 'blue' },
                { name: 'BTP & Génie Civil',  head: 'Marie Dubois',   color: 'green' },
                { name: 'Transport & Infra',  head: 'Pierre Moreau',  color: 'orange' },
                { name: 'Agro',               head: 'Claire Petit',   color: 'yellow' },
                { name: 'Digital & IT',       head: 'Lucas Roux',     color: 'purple' },
              ].map((dept, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }} viewport={{ once: true }}
                  className={`bg-${dept.color}-50 p-6 rounded-xl text-center shadow-lg hover:shadow-xl transition-shadow duration-300`}>
                  <h4 className={`text-lg font-bold text-${dept.color}-700 mb-2`}>{dept.name}</h4>
                  <p className="text-gray-600">{dept.head}</p>
                  <p className="text-sm text-gray-500 mt-2">+ 3 experts</p>
                </motion.div>
              ))}
            </div>

            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }} viewport={{ once: true }} className="text-center mt-12">
              <div className="inline-block bg-gray-600 text-white px-6 py-3 rounded-xl">
                <h4 className="font-bold">Département Administratif</h4>
                <p className="text-sm">RH • Comptabilité • Commercial</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Équipe ── */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-4">Notre Équipe</motion.h2>
          <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}
            className="text-xl text-gray-600 text-center mb-4 max-w-3xl mx-auto">
            Des experts passionnés qui travaillent ensemble pour réaliser vos projets
          </motion.p>

          {/* Compteur + bouton Ajouter */}
         

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div key={member.id}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.07 }} viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-xl transition-shadow duration-300 relative">

                {/* Bouton supprimer pour les membres ajoutés (id > 6) */}
                {member.id > 6 && (
                  <button
                    onClick={() => setConfirmDelete(member.id)}
                    className="absolute top-3 right-3 z-10 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                    title="Supprimer ce membre">
                    <FaTrash size={12} />
                  </button>
                )}

                <div className="relative h-64 overflow-hidden cursor-pointer" onClick={() => setSelectedMember(member)}>
                  <img src={member.image} alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-semibold mb-1">{member.role}</p>
                  <p className="text-sm text-gray-500 mb-3">{member.department}</p>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{member.bio}</p>
                  <div className="flex space-x-3">
                    {member.social.linkedin && (
                      <a href={member.social.linkedin} target="_blank" rel="noreferrer"
                        className="text-gray-400 hover:text-blue-600 transition-colors">
                        <FaLinkedin size={20} />
                      </a>
                    )}
                    {member.social.twitter && (
                      <a href={member.social.twitter} target="_blank" rel="noreferrer"
                        className="text-gray-400 hover:text-sky-500 transition-colors">
                        <FaTwitter size={20} />
                      </a>
                    )}
                    {member.social.email && (
                      <a href={`mailto:${member.social.email}`}
                        className="text-gray-400 hover:text-blue-600 transition-colors">
                        <FaEnvelope size={20} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Modal détail membre ── */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70"
            onClick={() => setSelectedMember(null)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }} transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden"
              onClick={e => e.stopPropagation()}>

              <div className="relative h-64">
                <img src={selectedMember.image} alt={selectedMember.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <button onClick={() => setSelectedMember(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                  <FaTimes className="text-white" size={18} />
                </button>
                <div className="absolute bottom-4 left-5 right-5">
                  <h2 className="text-2xl font-bold text-white">{selectedMember.name}</h2>
                  <p className="text-blue-300 font-semibold">{selectedMember.role}</p>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="bg-blue-50 rounded-xl p-3">
                    <p className="text-xs text-gray-500">Département</p>
                    <p className="font-bold text-sm">{selectedMember.department}</p>
                  </div>
                  <div className="bg-indigo-50 rounded-xl p-3">
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="font-bold text-sm truncate">{selectedMember.social.email || '—'}</p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-5">{selectedMember.bio}</p>
                <div className="flex items-center gap-4">
                  {selectedMember.social.linkedin && (
                    <a href={selectedMember.social.linkedin} target="_blank" rel="noreferrer"
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors">
                      <FaLinkedin size={18} /> LinkedIn
                    </a>
                  )}
                  {selectedMember.social.twitter && (
                    <a href={selectedMember.social.twitter} target="_blank" rel="noreferrer"
                      className="flex items-center gap-2 text-sky-500 hover:text-sky-700 font-medium text-sm transition-colors">
                      <FaTwitter size={18} /> Twitter
                    </a>
                  )}
                  {selectedMember.social.email && (
                    <a href={`mailto:${selectedMember.social.email}`}
                      className="flex items-center gap-2 text-gray-600 hover:text-gray-800 font-medium text-sm transition-colors">
                      <FaEnvelope size={18} /> Email
                    </a>
                  )}
                </div>
                {selectedMember.id > 6 && (
                  <button onClick={() => setConfirmDelete(selectedMember.id)}
                    className="mt-5 w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-50 text-red-600 border border-red-200 rounded-xl hover:bg-red-100 transition-colors font-semibold text-sm">
                    <FaTrash size={13} /> Supprimer ce membre
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Confirmation suppression ── */}
      <AnimatePresence>
        {confirmDelete && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60"
            onClick={() => setConfirmDelete(null)}>
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }} transition={{ type: 'spring', damping: 20 }}
              className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl" onClick={e => e.stopPropagation()}>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaTrash className="text-red-500" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Supprimer ce membre ?</h3>
                <p className="text-gray-500 text-sm mb-6">Cette action est irréversible.</p>
                <div className="flex gap-3">
                  <button onClick={() => setConfirmDelete(null)}
                    className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors">
                    Annuler
                  </button>
                  <button onClick={() => handleDelete(confirmDelete)}
                    className="flex-1 px-4 py-3 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors">
                    Supprimer
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Certifications ── */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12">Nos Certifications</motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }} viewport={{ once: true }}
                className="text-center group cursor-pointer">
                <div className="bg-gray-50 rounded-2xl p-6 mb-4 group-hover:shadow-lg transition-shadow duration-300">
                  <img src={cert.image} alt={cert.name} className="w-24 h-24 mx-auto object-contain" />
                </div>
                <h3 className="font-bold">{cert.name}</h3>
                <p className="text-sm text-gray-600">{cert.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Partenaires ── */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12">Nos Partenaires</motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {partners.map((partner, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: i * 0.1 }} viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-lg rounded-xl p-6 flex items-center justify-center hover:bg-white/20 transition-colors duration-300">
                <img src={partner.logo} alt={partner.name} className="max-w-full h-auto filter brightness-0 invert" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Bureau;
