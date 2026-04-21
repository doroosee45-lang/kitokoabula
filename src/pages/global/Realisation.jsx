import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaDownload, FaSearch, FaTimes, FaEye, FaCalendar,
  FaMapMarkerAlt, FaExpand, FaChevronLeft, FaChevronRight,
  FaFilePdf, FaPlus, FaTrash,
} from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import * as images from '../../assets/images';
import { useRealisations } from '../../components/contexts/RealisationContext';

const Realisation = () => {
  const navigate = useNavigate();
  const { realisations, fetchRealisations, deleteRealisation } = useRealisations();

  const [filter, setFilter]                   = useState('all');
  const [selectedRealisation, setSelected]    = useState(null);
  const [searchTerm, setSearchTerm]           = useState('');
  const [lightboxImage, setLightboxImage]     = useState(null);
  const [currentImageIndex, setCurrentIndex] = useState(0);
  const [confirmDelete, setConfirmDelete]     = useState(null);

  // ✅ Charger depuis le backend au montage
  useEffect(() => {
    fetchRealisations();
  }, [fetchRealisations]);

  const categories = [
    { id: 'all',          label: 'Toutes les réalisations' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'btp',          label: 'BTP' },
    { id: 'transport',    label: 'Transport' },
    { id: 'elevage',      label: 'Élevage' },
    { id: 'pisciculture', label: 'Pisciculture' },
    { id: 'digital',      label: 'Digital' },
  ];

  const filtered = realisations.filter(r =>
    (filter === 'all' || r.category === filter) &&
    (r.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
     r.secteur?.toLowerCase().includes(searchTerm.toLowerCase()) ||
     r.client?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const stats = {
    total:          realisations.length,
    livrees:        realisations.filter(r => r.status === 'Livré').length,
    enCours:        realisations.filter(r => r.status === 'En cours').length,
    investissement: '850M €',
  };

  // ✅ Identifier les réalisations supprimables (venant du backend = ont un _id MongoDB)
  const isDeletable = (r) => r._id && !String(r._id).startsWith('static-');
  const getId       = (r) => r._id || r.id;

  const downloadImage = (imgSrc, filename) => {
    const url = typeof imgSrc === 'string' ? imgSrc : imgSrc?.default || imgSrc;
    if (!url) return;
    if (url.startsWith('data:')) {
      const a = document.createElement('a');
      a.href = url; a.download = filename || 'image.jpg';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      return;
    }
    fetch(url).then(r => r.blob()).then(blob => {
      const b = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = b; a.download = filename || 'image.jpg';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      URL.revokeObjectURL(b);
    }).catch(() => window.open(url, '_blank'));
  };

  const openLightbox = (real, index) => {
    setSelected(real);
    setLightboxImage(real.images[index]);
    setCurrentIndex(index);
  };

  const nextImage = () => {
    if (!selectedRealisation) return;
    const i = (currentImageIndex + 1) % selectedRealisation.images.length;
    setCurrentIndex(i); setLightboxImage(selectedRealisation.images[i]);
  };
  const prevImage = () => {
    if (!selectedRealisation) return;
    const i = (currentImageIndex - 1 + selectedRealisation.images.length) % selectedRealisation.images.length;
    setCurrentIndex(i); setLightboxImage(selectedRealisation.images[i]);
  };

  const handleDelete = async (id) => {
    await deleteRealisation(id);
    setConfirmDelete(null);
    setSelected(null);
  };

  return (
    <div className="min-h-screen pt-20 bg-gray-50">

      {/* Hero */}
      <section className="relative h-[550px] flex items-center justify-center overflow-hidden">
        <motion.div className="absolute top-0 left-0 w-1/2 h-full"
          animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}>
          <img src={images.real} alt="" className="w-full h-full object-cover" />
        </motion.div>
        <motion.div className="absolute top-0 right-0 w-1/2 h-full"
          animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 2 }}>
          <img src={images.real1} alt="" className="w-full h-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-6">Nos Réalisations</motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-8">Découvrez comment nous donnons vie aux projets les plus ambitieux</motion.p>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[
              { val: stats.total,          label: 'Projets' },
              { val: stats.livrees,        label: 'Livrés' },
              { val: stats.enCours,        label: 'En cours' },
              { val: stats.investissement, label: 'Investissement' },
            ].map(s => (
              <div key={s.label} className="bg-white/10 backdrop-blur-lg rounded-lg p-4">
                <div className="text-3xl font-bold">{s.val}</div>
                <div className="text-sm opacity-80">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Filtres */}
      <section className="py-8 bg-white shadow-md sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map(cat => (
                <button key={cat.id} onClick={() => setFilter(cat.id)}
                  className={`px-4 py-2 rounded-full transition-all duration-300 text-sm font-medium ${
                    filter === cat.id
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}>
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <div className="relative w-full lg:w-64">
                <input type="text" placeholder="Rechercher..." value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
             
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 pt-6">
        <p className="text-sm text-gray-500">{filtered.length} réalisation{filtered.length !== 1 ? 's' : ''}</p>
      </div>

      {/* Grille */}
      <section className="py-10">
        <div className="container mx-auto px-4">
          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
                <p className="text-6xl mb-4">🔍</p>
                <p className="text-xl font-semibold text-gray-600 mb-2">Aucune réalisation trouvée</p>
                <button onClick={() => navigate('/addRealisation')}
                  className="mt-4 inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold">
                  <FaPlus /> Ajouter une réalisation
                </button>
              </motion.div>
            ) : (
              <motion.div key={filter + searchTerm} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map((real, index) => (
                  <motion.div key={getId(real) || index}
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden group cursor-pointer hover:shadow-2xl transition-all duration-300"
                    onClick={() => setSelected(real)}>
                    <div className="relative h-64 overflow-hidden">
                      <img src={real.image} alt={real.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute top-4 right-4 flex gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${real.status === 'Livré' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'}`}>
                          {real.status}
                        </span>
                        {/* ✅ Bouton suppression uniquement pour les réalisations backend */}
                        {isDeletable(real) && (
                          <button onClick={e => { e.stopPropagation(); setConfirmDelete(getId(real)); }}
                            className="w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors shadow">
                            <FaTrash size={11} />
                          </button>
                        )}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                        <div className="p-6 text-white">
                          <p className="text-sm mb-1 flex items-center"><FaMapMarkerAlt className="mr-1" size={12} />{real.location}</p>
                          <h3 className="text-xl font-bold mb-2">{real.title}</h3>
                          <p className="text-sm mb-3">{real.secteur}</p>
                          <span className="text-blue-400 text-sm font-semibold flex items-center"><FaEye className="mr-2" /> Voir détails</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-lg font-bold">{real.title}</h3>
                        <span className="text-sm text-gray-500 flex items-center"><FaCalendar className="mr-1" size={12} />{real.year}</span>
                      </div>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{real.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {real.technologies?.slice(0, 3).map((t, i) => (
                          <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs">{t}</span>
                        ))}
                        {real.technologies?.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs">+{real.technologies.length - 3}</span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Modal détail */}
      <AnimatePresence>
        {selectedRealisation && !lightboxImage && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 overflow-y-auto"
            onClick={() => setSelected(null)}>
            <motion.div initial={{ scale: 0.9, opacity: 0, y: 50 }} animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }} transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl max-w-5xl w-full my-8" onClick={e => e.stopPropagation()}>
              <div className="relative">
                <button onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 z-20 w-12 h-12 bg-white/90 rounded-full shadow-xl flex items-center justify-center hover:bg-gray-100">
                  <FaTimes className="text-gray-600" size={20} />
                </button>
                <div className="relative h-[400px] rounded-t-3xl overflow-hidden">
                  <img src={selectedRealisation.image} alt={selectedRealisation.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h2 className="text-4xl font-bold text-white mb-2">{selectedRealisation.title}</h2>
                    <p className="text-xl text-white/90">{selectedRealisation.secteur}</p>
                  </div>
                </div>
                <div className="p-8">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                      { label: 'Client',       val: selectedRealisation.client },
                      { label: 'Localisation', val: selectedRealisation.location },
                      { label: 'Année',        val: selectedRealisation.year },
                      { label: 'Catégorie',    val: selectedRealisation.category },
                    ].map(item => (
                      <div key={item.label} className="bg-gray-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-600">{item.label}</p>
                        <p className="font-bold capitalize">{item.val}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-8">{selectedRealisation.description}</p>
                  {selectedRealisation.images?.length > 0 && (
                    <div className="mb-8">
                      <h3 className="text-2xl font-bold mb-4">Galerie</h3>
                      <div className="grid grid-cols-3 gap-4">
                        {selectedRealisation.images.map((img, i) => (
                          <div key={i} className="relative group">
                            <img src={img} alt="" className="w-full h-32 object-cover rounded-lg cursor-pointer"
                              onClick={() => openLightbox(selectedRealisation, i)} />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                              <button onClick={e => { e.stopPropagation(); openLightbox(selectedRealisation, i); }}
                                className="p-2 bg-white rounded-full hover:bg-gray-200"><FaExpand size={14} /></button>
                              <button onClick={e => { e.stopPropagation(); downloadImage(img, `image-${i+1}.jpg`); }}
                                className="p-2 bg-white rounded-full hover:bg-gray-200"><FaDownload size={14} /></button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="flex flex-wrap items-center justify-center gap-4">
                    {isDeletable(selectedRealisation) && (
                      <button onClick={() => setConfirmDelete(getId(selectedRealisation))}
                        className="flex items-center px-6 py-4 bg-red-50 text-red-600 border border-red-200 rounded-xl hover:bg-red-100 transition-colors">
                        <FaTrash className="mr-2" size={14} /> Supprimer
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && selectedRealisation && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95" onClick={() => setLightboxImage(null)}>
            <div className="relative w-full h-full flex items-center justify-center">
              <button onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30">
                <FaTimes className="text-white" size={24} />
              </button>
              {selectedRealisation.images.length > 1 && (
                <>
                  <button onClick={e => { e.stopPropagation(); prevImage(); }}
                    className="absolute left-4 z-10 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30">
                    <FaChevronLeft className="text-white" size={24} />
                  </button>
                  <button onClick={e => { e.stopPropagation(); nextImage(); }}
                    className="absolute right-4 z-10 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30">
                    <FaChevronRight className="text-white" size={24} />
                  </button>
                </>
              )}
              <motion.img key={currentImageIndex} src={lightboxImage} alt=""
                className="max-w-full max-h-full object-contain p-4"
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }}
                onClick={e => e.stopPropagation()} />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 rounded-full px-6 py-3 text-white text-sm">
                {currentImageIndex + 1} / {selectedRealisation.images.length}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confirmation suppression */}
      <AnimatePresence>
        {confirmDelete && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60"
            onClick={() => setConfirmDelete(null)}>
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }} transition={{ type: 'spring', damping: 20 }}
              className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl text-center" onClick={e => e.stopPropagation()}>
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaTrash className="text-red-500" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Supprimer la réalisation ?</h3>
              <p className="text-gray-500 text-sm mb-6">Cette action est irréversible.</p>
              <div className="flex gap-3">
                <button onClick={() => setConfirmDelete(null)}
                  className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold hover:bg-gray-50">Annuler</button>
                <button onClick={() => handleDelete(confirmDelete)}
                  className="flex-1 px-4 py-3 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700">Supprimer</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-purple-900" />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Vous avez un projet ?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">Rejoignez nos clients satisfaits et donnez vie à vos projets les plus ambitieux</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-blue-600 transition-all font-semibold">
              Discuter de votre projet
            </Link>
            <Link to="/plan" className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-gray-100 transition-all font-semibold shadow-lg">
              Demander un plan
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Realisation;