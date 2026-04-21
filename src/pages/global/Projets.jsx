import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  FaDownload, 
  FaSearch, 
  FaTimes, 
  FaExpand, 
  FaChevronLeft, 
  FaChevronRight,
  FaFilePdf,
  FaPlus,
  FaTrash,
} from 'react-icons/fa';
import * as images from '../../assets/images';
import { useProjects } from '../../components/contexts/ProjectContext';

const Projets = () => {
  const navigate = useNavigate();
  const { projects, deleteProject } = useProjects();

  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [confirmDelete, setConfirmDelete] = useState(null); // project id to delete

  const categories = [
    { id: 'all', label: 'Tous' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'btp', label: 'BTP' },
    { id: 'transport', label: 'Transport' },
    { id: 'elevage', label: 'Élevage' },
    { id: 'pisciculture', label: 'Pisciculture' }
  ];

  const filteredProjects = projects.filter(project => 
    (filter === 'all' || project.category === filter) &&
    (project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
     project.sector.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Téléchargement d'une image
  const downloadImage = (imgSrc, filename) => {
    const url = typeof imgSrc === 'string' ? imgSrc : imgSrc?.default || imgSrc;
    // Base64 images
    if (url && url.startsWith('data:')) {
      const link = document.createElement('a');
      link.href = url;
      link.download = filename || 'image.jpg';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    fetch(url)
      .then(response => response.blob())
      .then(blob => {
        const blobUrl = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = filename || 'image.jpg';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(blobUrl);
      })
      .catch(() => {
        window.open(url, '_blank');
      });
  };

  const openLightbox = (project, index) => {
    setSelectedProject(project);
    setLightboxImage(project.images[index]);
    setCurrentImageIndex(index);
  };

  const closeLightbox = () => setLightboxImage(null);

  const nextImage = () => {
    if (selectedProject) {
      const newIndex = (currentImageIndex + 1) % selectedProject.images.length;
      setCurrentImageIndex(newIndex);
      setLightboxImage(selectedProject.images[newIndex]);
    }
  };

  const prevImage = () => {
    if (selectedProject) {
      const newIndex = (currentImageIndex - 1 + selectedProject.images.length) % selectedProject.images.length;
      setCurrentImageIndex(newIndex);
      setLightboxImage(selectedProject.images[newIndex]);
    }
  };

  const handleDelete = (id) => {
    deleteProject(id);
    setConfirmDelete(null);
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen pt-20">

      {/* Hero Section */}
      <section className="relative h-[550px] flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 w-1/2 h-full"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        >
          <img src={images.real} alt="Hero left" className="w-full h-full object-cover" />
        </motion.div>
        
        <motion.div
          className="absolute top-0 right-0 w-1/2 h-full"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        >
          <img src={images.real} alt="Hero right" className="w-full h-full object-cover" />
        </motion.div>
        
        <div className="absolute inset-0 bg-black/50"></div>
        
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-4"
          >
            Nos Projets
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl max-w-2xl mx-auto"
          >
            Découvrez nos réalisations qui façonnent le monde de demain
          </motion.p>
        </div>
      </section>

      {/* Filtres + bouton Ajouter */}
      <section className="py-8 bg-gray-50 sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setFilter(cat.id)}
                  className={`px-4 py-2 rounded-full transition-all duration-300 ${
                    filter === cat.id
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-3">
              {/* Bouton Ajouter un projet */}
              
            </div>
          </div>
        </div>
      </section>

      {/* Compteur */}
      <div className="container mx-auto px-4 pt-6">
        <p className="text-sm text-gray-500">
          {filteredProjects.length} projet{filteredProjects.length !== 1 ? 's' : ''} trouvé{filteredProjects.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Grille des projets */}
      <section className="py-10">
        <div className="container mx-auto px-4">
          <AnimatePresence mode="wait">
            {filteredProjects.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 text-gray-400"
              >
                <p className="text-6xl mb-4">🔍</p>
                <p className="text-xl font-semibold text-gray-600 mb-2">Aucun projet trouvé</p>
                <p className="text-sm mb-6">Essayez d'autres filtres ou ajoutez un nouveau projet</p>
                <button
                  onClick={() => navigate('/projets/add')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                >
                  <FaPlus /> Ajouter un projet
                </button>
              </motion.div>
            ) : (
              <motion.div 
                key={filter + searchTerm}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="group cursor-pointer"
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="relative overflow-hidden rounded-xl shadow-lg">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4 flex gap-2">
                        <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                          {project.status}
                        </span>
                        {/* Bouton supprimer (uniquement projets ajoutés manuellement) */}
                        {project.id > 2 && (
                          <button
                            onClick={(e) => { e.stopPropagation(); setConfirmDelete(project.id); }}
                            className="w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors shadow"
                            title="Supprimer"
                          >
                            <FaTrash size={11} />
                          </button>
                        )}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                        <div className="p-6 text-white">
                          <p className="text-sm mb-1">{project.sector}</p>
                          <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                          <p className="text-sm mb-2">{project.location} • {project.year}</p>
                          <button className="text-blue-400 hover:text-blue-300 text-sm font-semibold">
                            Voir détails →
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Modal du projet */}
      <AnimatePresence>
        {selectedProject && !lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100"
                >
                  <FaTimes />
                </button>
                
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="w-full h-80 object-cover rounded-t-2xl"
                />
                
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="text-sm text-blue-600 font-semibold">{selectedProject.sector}</span>
                      <h2 className="text-3xl font-bold mt-2">{selectedProject.title}</h2>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      selectedProject.status === 'Terminé' 
                        ? 'bg-green-100 text-green-700' 
                        : selectedProject.status === 'En cours'
                        ? 'bg-yellow-100 text-yellow-700'
                        : selectedProject.status === 'Annulé'
                        ? 'bg-red-100 text-red-600'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {selectedProject.status}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-6">{selectedProject.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div>
                      <p className="text-sm text-gray-500">Localisation</p>
                      <p className="font-semibold">{selectedProject.location}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Année</p>
                      <p className="font-semibold">{selectedProject.year}</p>
                    </div>
                  </div>
                  
                  {selectedProject.details && selectedProject.details.length > 0 && (
                    <div className="mb-8">
                      <h3 className="text-xl font-bold mb-4">Détails du projet</h3>
                      <ul className="space-y-2">
                        {selectedProject.details.filter(Boolean).map((detail, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {/* Galerie */}
                  {selectedProject.images && selectedProject.images.length > 0 && (
                    <div className="mb-8">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold">Galerie</h3>
                        <span className="text-sm text-gray-500">{selectedProject.images.length} images</span>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        {selectedProject.images.map((img, index) => (
                          <div key={index} className="relative group">
                            <img 
                              src={img} 
                              alt={`${selectedProject.title} - ${index + 1}`} 
                              className="w-full h-24 object-cover rounded-lg cursor-pointer"
                              onClick={() => openLightbox(selectedProject, index)}
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center gap-2">
                              <button
                                onClick={(e) => { e.stopPropagation(); openLightbox(selectedProject, index); }}
                                className="p-2 bg-white rounded-full hover:bg-gray-200"
                                title="Agrandir"
                              >
                                <FaExpand size={14} className="text-gray-800" />
                              </button>
                              <button
                                onClick={(e) => { e.stopPropagation(); downloadImage(img, `${selectedProject.title}-${index+1}.jpg`); }}
                                className="p-2 bg-white rounded-full hover:bg-gray-200"
                                title="Télécharger"
                              >
                                <FaDownload size={14} className="text-gray-800" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex flex-wrap items-center gap-4">
                    <button 
                      onClick={() => downloadImage(selectedProject.image, `${selectedProject.title}-fiche.pdf`)}
                      className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
                    >
                      <FaFilePdf className="mr-2" />
                      Télécharger la fiche projet (PDF)
                    </button>

                    {selectedProject.id > 2 && (
                      <button
                        onClick={() => setConfirmDelete(selectedProject.id)}
                        className="flex items-center px-6 py-3 bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 transition-colors duration-300"
                      >
                        <FaTrash className="mr-2" size={14} />
                        Supprimer le projet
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
        {lightboxImage && selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95"
            onClick={closeLightbox}
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <FaTimes className="text-white" size={24} />
              </button>

              {selectedProject.images.length > 1 && (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); prevImage(); }}
                    className="absolute left-4 z-10 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <FaChevronLeft className="text-white" size={24} />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); nextImage(); }}
                    className="absolute right-4 z-10 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <FaChevronRight className="text-white" size={24} />
                  </button>
                </>
              )}

              <motion.img
                key={currentImageIndex}
                src={lightboxImage}
                alt={`${selectedProject.title} - ${currentImageIndex + 1}`}
                className="max-w-full max-h-full object-contain p-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
              />

              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-4 bg-black/50 backdrop-blur-sm rounded-full px-6 py-3">
                <button
                  onClick={() => downloadImage(lightboxImage, `${selectedProject.title}-${currentImageIndex+1}.jpg`)}
                  className="text-white hover:text-blue-400 transition-colors flex items-center gap-2"
                >
                  <FaDownload /> Télécharger
                </button>
                <span className="text-white">
                  {currentImageIndex + 1} / {selectedProject.images.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de confirmation de suppression */}
      <AnimatePresence>
        {confirmDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60"
            onClick={() => setConfirmDelete(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 20 }}
              className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaTrash className="text-red-500" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Supprimer le projet ?</h3>
                <p className="text-gray-500 text-sm mb-6">Cette action est irréversible.</p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setConfirmDelete(null)}
                    className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={() => handleDelete(confirmDelete)}
                    className="flex-1 px-4 py-3 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Projets;
