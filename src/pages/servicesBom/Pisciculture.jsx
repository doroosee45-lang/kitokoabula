import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import {
  FaTimes, FaChevronLeft, FaChevronRight, FaFilePdf,
  FaPlus, FaTrash,
} from 'react-icons/fa';
import * as images from '../../assets/images';
import { useSecteur } from '../../components/contexts/SecteurContext';

// ─── Modal Portal ─────────────────────────────────────────────
const Modal = ({ children, onClose, zIndex = 50 }) => {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return createPortal(
    <div
      style={{ zIndex, position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
      onClick={onClose}
    >
      <div onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.body
  );
};

// ─── Carte projet ─────────────────────────────────────────────
const ProjectCard = React.memo(({ project, onOpen, onDelete, isUser }) => {
  const id = project?._id || project?.id;
  return (
    <div className="group cursor-pointer relative" onClick={() => onOpen(project)}>
      {isUser && (
        <button
          onClick={e => { e.stopPropagation(); onDelete(id); }}
          className="absolute top-3 left-3 z-10 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors shadow-lg opacity-0 group-hover:opacity-100"
        >
          <FaTrash size={12} />
        </button>
      )}
      <div className="relative overflow-hidden rounded-xl shadow-lg">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${project.status === 'Terminé' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'}`}>
            {project.status}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-6 text-white">
            <p className="text-sm mb-1 text-blue-300">{project.sector}</p>
            <h3 className="text-xl font-bold mb-1">{project.title}</h3>
            <p className="text-sm mb-3 text-gray-300">{project.location} • {project.year}</p>
            <span className="text-blue-400 text-sm font-semibold">Voir détails →</span>
          </div>
        </div>
      </div>
    </div>
  );
});

// ─── SecteurPage ──────────────────────────────────────────────
const SecteurPage = ({ secteurKey, heroTitle, heroSubtitle, heroImages }) => {
  const navigate = useNavigate();
  const { getProjects, fetchProjects, deleteProject } = useSecteur();
  const projects = getProjects(secteurKey);

  const [loading, setLoading]               = useState(true);
  const [selectedProject, setSelected]      = useState(null);
  const [lightboxIndex, setLightboxIndex]   = useState(null);
  const [confirmDeleteId, setConfirmDelete] = useState(null);

  // FIX: fetchProjects stabilisé avec useCallback pour pouvoir l'inclure
  // dans le tableau de dépendances sans boucle infinie
  const stableFetch = useCallback(() => {
    setLoading(true);
    fetchProjects(secteurKey).finally(() => setLoading(false));
  }, [secteurKey, fetchProjects]);

  useEffect(() => {
    stableFetch();
  }, [stableFetch]);

  const getProjectId = (p) => p?._id || p?.id;
  const isUserProject = (p) => !!p?._id;

  const downloadFile = (src, filename) => {
    const url = typeof src === 'string' ? src : src?.default || src;
    if (!url) return;
    if (url.startsWith('data:')) {
      const a = document.createElement('a');
      a.href = url; a.download = filename || 'file';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      return;
    }
    fetch(url).then(r => r.blob()).then(blob => {
      const b = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = b; a.download = filename || 'file';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      URL.revokeObjectURL(b);
    }).catch(() => window.open(url, '_blank'));
  };

  const handleDelete = async (id) => {
    await deleteProject(secteurKey, id);
    setConfirmDelete(null);
    setSelected(null);
  };

  const lightboxImages = selectedProject?.images || [];
  const currentImg = lightboxIndex !== null ? lightboxImages[lightboxIndex] : null;
  const prevImg = () => setLightboxIndex(i => (i - 1 + lightboxImages.length) % lightboxImages.length);
  const nextImg = () => setLightboxIndex(i => (i + 1) % lightboxImages.length);

  return (
    <div className="min-h-screen pt-20">
      <style>{`
        @keyframes heroScale0 { 0%,100%{transform:scale(1)} 50%{transform:scale(1.1)} }
        @keyframes heroScale1 { 0%,100%{transform:scale(1)} 50%{transform:scale(1.15)} }
        .hero-img-0 { animation: heroScale0 18s ease-in-out infinite; }
        .hero-img-1 { animation: heroScale1 22s ease-in-out infinite 2s; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        .fade-up-1 { animation: fadeUp 0.8s ease forwards; }
        .fade-up-2 { animation: fadeUp 0.8s ease 0.2s forwards; opacity:0; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        .skeleton { background:#e5e7eb; border-radius:12px; animation: pulse 1.5s ease-in-out infinite; }
      `}</style>

      {/* Hero */}
      <section className="relative h-[550px] flex items-center justify-center overflow-hidden">
        <div className="absolute top-0 left-0 w-1/2 h-full overflow-hidden">
          <img src={heroImages[0]} alt="" className="w-full h-full object-cover hero-img-0" />
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full overflow-hidden">
          <img src={heroImages[1]} alt="" className="w-full h-full object-cover hero-img-1" />
        </div>
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4 max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 fade-up-1">{heroTitle}</h1>
          <p className="text-xl max-w-2xl mx-auto fade-up-2">{heroSubtitle}</p>
        </div>
      </section>

      {/* Barre */}
      <section className="py-6 bg-white shadow-sm">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            {loading ? 'Chargement...' : `${projects.length} projet${projects.length !== 1 ? 's' : ''}`}
          </p>
        </div>
      </section>

      {/* Grille */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1,2,3].map(i => (
                <div key={i} className="skeleton h-64 w-full" />
              ))}
            </div>
          ) : projects.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🔍</p>
              <p className="text-xl font-semibold text-gray-600 mb-2">Aucun projet pour l'instant</p>
              <button
                onClick={() => navigate(`/addSecteurProject/${secteurKey}`)}
                className="mt-4 inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:opacity-90 transition-all"
              >
                <FaPlus /> Ajouter le premier projet
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <ProjectCard
                  key={getProjectId(project) || `proj-${index}`}
                  project={project}
                  onOpen={setSelected}
                  onDelete={(id) => setConfirmDelete(id)}
                  isUser={isUserProject(project)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Modal projet */}
      {selectedProject && lightboxIndex === null && (
        <Modal onClose={() => setSelected(null)} zIndex={50}>
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white z-10">
              <div>
                <p className="text-sm text-blue-600 font-semibold">{selectedProject.sector}</p>
                <h2 className="text-2xl font-bold text-gray-900">{selectedProject.title}</h2>
                <p className="text-sm text-gray-500 mt-1">{selectedProject.location} • {selectedProject.year}</p>
              </div>
              <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition" onClick={() => setSelected(null)}>
                <FaTimes size={16} />
              </button>
            </div>
            {selectedProject.description && (
              <div className="px-6 py-4 border-b">
                <p className="text-gray-600 leading-relaxed">{selectedProject.description}</p>
              </div>
            )}
            {selectedProject.details?.filter(Boolean).length > 0 && (
              <div className="px-6 py-4 border-b">
                <h3 className="font-semibold text-gray-800 mb-3">Détails techniques</h3>
                <ul className="space-y-1.5">
                  {selectedProject.details.filter(Boolean).map((d, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-blue-500 mt-0.5 flex-shrink-0">•</span> {d}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {selectedProject.images?.length > 0 && (
              <div className="px-6 py-4 border-b">
                <h3 className="font-semibold text-gray-800 mb-3">Galerie</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {selectedProject.images.map((img, i) => (
                    <img key={i} src={img} alt={`Vue ${i + 1}`}
                      className="w-full h-40 object-cover rounded-lg cursor-pointer hover:opacity-80 hover:scale-105 transition"
                      onClick={() => setLightboxIndex(i)} />
                  ))}
                </div>
              </div>
            )}
            <div className="flex justify-between items-center p-4">
              {selectedProject.pdf ? (
                <button className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition flex items-center gap-2"
                  onClick={() => downloadFile(selectedProject.pdf, `${selectedProject.title}.pdf`)}>
                  <FaFilePdf /> Télécharger PDF
                </button>
              ) : <div />}
              {isUserProject(selectedProject) && (
                <button className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-700 transition flex items-center gap-2"
                  onClick={() => { setConfirmDelete(getProjectId(selectedProject)); setSelected(null); }}>
                  <FaTrash /> Supprimer
                </button>
              )}
            </div>
          </div>
        </Modal>
      )}

      {/* Lightbox */}
      {currentImg && (
        <Modal onClose={() => setLightboxIndex(null)} zIndex={60}>
          <div className="relative flex items-center justify-center" onClick={e => e.stopPropagation()}>
            <img src={currentImg} alt="Vue agrandie" className="max-h-[85vh] max-w-[90vw] rounded-lg shadow-2xl object-contain" />
            <button className="absolute top-2 right-2 w-10 h-10 bg-black/60 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition"
              onClick={() => setLightboxIndex(null)}><FaTimes /></button>
            {lightboxImages.length > 1 && (
              <>
                <button className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition" onClick={prevImg}><FaChevronLeft /></button>
                <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition" onClick={nextImg}><FaChevronRight /></button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
                  {lightboxIndex + 1} / {lightboxImages.length}
                </div>
              </>
            )}
          </div>
        </Modal>
      )}

      {/* Confirmation suppression */}
      {confirmDeleteId && (
        <Modal onClose={() => setConfirmDelete(null)} zIndex={70}>
          <div className="bg-white p-8 rounded-2xl max-w-sm w-full text-center shadow-2xl">
            <div className="text-5xl mb-4">🗑️</div>
            <h3 className="font-bold text-gray-900 text-xl mb-2">Supprimer ce projet ?</h3>
            <p className="text-gray-500 text-sm mb-6">Cette action est irréversible.</p>
            <div className="flex justify-center gap-4">
              <button className="px-6 py-2.5 bg-red-500 text-white rounded-xl hover:bg-red-700 transition font-semibold"
                onClick={() => handleDelete(confirmDeleteId)}>Supprimer</button>
              <button className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition font-semibold"
                onClick={() => setConfirmDelete(null)}>Annuler</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ╔══════════════════════════════════════════════════════════════╗
// ║          ZONE À PERSONNALISER PAR SECTEUR                  ║
// ╚══════════════════════════════════════════════════════════════╝

export const Architecture = () => (
  <SecteurPage secteurKey="architecture" heroTitle="Architecture & BIM"
    heroSubtitle="Des conceptions innovantes qui allient esthétique, fonctionnalité et durabilité"
    heroImages={[images.real, images.real]} />
);
export const Btp = () => (
  <SecteurPage secteurKey="btp" heroTitle="BTP & Génie Civil"
    heroSubtitle="Des ouvrages solides, durables et conçus avec les meilleures technologies"
    heroImages={[images.real2, images.real3]} />
);
export const Transport = () => (
  <SecteurPage secteurKey="transport" heroTitle="Transport & Infrastructures"
    heroSubtitle="Des infrastructures qui connectent les territoires et fluidifient les échanges"
    heroImages={[images.real3, images.real4]} />
);
export const Elevage = () => (
  <SecteurPage secteurKey="elevage" heroTitle="Élevage"
    heroSubtitle="Des solutions modernes pour une agriculture connectée et productive"
    heroImages={[images.real4, images.real5]} />
);
export const Pisciculture = () => (
  <SecteurPage secteurKey="pisciculture" heroTitle="Pisciculture"
    heroSubtitle="Des systèmes aquacoles durables et performants"
    heroImages={[images.real5, images.real6]} />
);
export const Digital = () => (
  <SecteurPage secteurKey="digital" heroTitle="Digital & IT"
    heroSubtitle="La transformation digitale au service de vos projets d'ingénierie"
    heroImages={[images.real6, images.real9]} />
);

export default Pisciculture;