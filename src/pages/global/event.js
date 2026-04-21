import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import {
  FaPlus, FaImage, FaCheckCircle, FaExclamationCircle,
  FaArrowLeft, FaTimes, FaTrash,
} from 'react-icons/fa';
import { useSecteur } from '../../components/contexts/SecteurContext';

export const SECTEUR_CONFIG = {
  architecture: {
    label:       'Architecture & BIM',
    emoji:       '🏛️',
    gradient:    'from-blue-600 to-indigo-600',
    backPath:    '/architecture',
    sectorHints: ['Architecture & BIM', 'Urbanisme', 'Conception bioclimatique', 'Réhabilitation'],
  },
  btp: {
    label:       'BTP & Génie Civil',
    emoji:       '🏗️',
    gradient:    'from-orange-500 to-red-500',
    backPath:    '/btp',
    sectorHints: ['Génie Civil', 'Construction', 'Fondations', 'Charpente métallique'],
  },
  transport: {
    label:       'Transport & Infrastructures',
    emoji:       '🛣️',
    gradient:    'from-green-600 to-teal-600',
    backPath:    '/transport',
    sectorHints: ['Infrastructure routière', 'Infrastructure maritime', 'Ferroviaire', 'Aéroport'],
  },
  elevage: {
    label:       'Élevage',
    emoji:       '🐄',
    gradient:    'from-yellow-500 to-amber-600',
    backPath:    '/elevage',
    sectorHints: ['Élevage moderne', 'Aviculture', 'Bovin', 'Aquaculture terrestre'],
  },
  pisciculture: {
    label:       'Pisciculture',
    emoji:       '🐟',
    gradient:    'from-cyan-600 to-blue-600',
    backPath:    '/pisciculture',
    sectorHints: ['Pisciculture', 'Aquaculture', 'Système RAS', 'Cages flottantes'],
  },
  digital: {
    label:       'Digital & IT',
    emoji:       '💻',
    gradient:    'from-purple-600 to-violet-600',
    backPath:    '/digital',
    sectorHints: ['Transformation digitale', 'Automatisation', 'IoT', 'Développement logiciel'],
  },
};

const STATUTS   = ['Terminé', 'En cours', 'En attente', 'Annulé'];
const CURR_YEAR = new Date().getFullYear();
const YEARS     = Array.from({ length: 10 }, (_, i) => String(CURR_YEAR - i));

const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload  = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(file);
  });

const defaultForm = {
  title: '', sector: '', location: '',
  year: String(CURR_YEAR), status: 'En cours',
  description: '', details: [''], image: null, images: [],
};

const AddSecteurProject = () => {
  const { secteur }    = useParams();
  const navigate       = useNavigate();
  const { addProject } = useSecteur();
  const config         = SECTEUR_CONFIG[secteur];

  // ✅ TOUS les hooks AVANT le early return
  const [form, setForm]                     = useState(defaultForm);
  const [errors, setErrors]                 = useState({});
  const [toast, setToast]                   = useState(null);
  const [isSubmitting, setSubmit]           = useState(false);
  const [previewMain, setPreviewMain]       = useState(null);
  const [previewGallery, setPreviewGallery] = useState([]);
  const [dragActive, setDrag]               = useState(false);
  const mainRef    = useRef();
  const galleryRef = useRef();

  // ✅ Le early return est APRÈS tous les hooks
  if (!config) { navigate('/'); return null; }

  const setField = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
    setErrors(e => ({ ...e, [field]: undefined }));
  };
  const setDetail    = (i, val) => { const a = [...form.details]; a[i] = val; setField('details', a); };
  const addDetail    = () => setField('details', [...form.details, '']);
  const removeDetail = (i) => setField('details', form.details.filter((_, idx) => idx !== i));

  const handleMain = async (file) => {
    if (!file) return;
    const b64 = await fileToBase64(file);
    setField('image', b64); setPreviewMain(b64);
  };
  const handleGallery = async (files) => {
    const arr  = Array.from(files).slice(0, 8 - form.images.length);
    const b64s = await Promise.all(arr.map(fileToBase64));
    setField('images', [...form.images, ...b64s]);
    setPreviewGallery(p => [...p, ...b64s]);
  };
  const removeGalleryImg = (i) => {
    setField('images', form.images.filter((_, idx) => idx !== i));
    setPreviewGallery(p => p.filter((_, idx) => idx !== i));
  };

  const validate = () => {
    const e = {};
    if (!form.title.trim())       e.title       = 'Le titre est requis';
    if (!form.sector.trim())      e.sector      = 'Le secteur est requis';
    if (!form.location.trim())    e.location    = 'La localisation est requise';
    if (!form.description.trim()) e.description = 'La description est requise';
    if (!form.image)              e.image       = "L'image principale est requise";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); showToast('error', 'Corrigez les erreurs.'); return; }
    setSubmit(true);
    try {
      addProject(secteur, {
        ...form,
        details: form.details.filter(d => d.trim()),
        images:  form.images.length ? form.images : [form.image],
      });
      showToast('success', 'Projet publié avec succès !');
      setTimeout(() => navigate(config.backPath), 2000);
    } catch { showToast('error', "Erreur. Réessayez."); }
    finally { setSubmit(false); }
  };

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), type === 'success' ? 2500 : 4000);
  };

  const handleReset = () => {
    setForm(defaultForm); setErrors({});
    setPreviewMain(null); setPreviewGallery([]);
  };

  const statusCls = (s) => {
    switch (s) {
      case 'Terminé':    return 'bg-green-100 text-green-700';
      case 'En cours':   return 'bg-yellow-100 text-yellow-700';
      case 'En attente': return 'bg-gray-100 text-gray-600';
      case 'Annulé':     return 'bg-red-100 text-red-600';
      default:           return 'bg-blue-100 text-blue-700';
    }
  };

  const iCls = (error) =>
    `w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 text-gray-800 bg-gray-50 focus:bg-white focus:outline-none focus:ring-0 ${
      error ? 'border-red-400' : 'border-gray-200 focus:border-blue-500'
    }`;

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gradient-to-br from-gray-50 to-gray-100">

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: -60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -60 }}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl text-white font-semibold text-sm ${toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
            {toast.type === 'success' ? <FaCheckCircle size={18} /> : <FaExclamationCircle size={18} />}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4 max-w-4xl">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-10">
          <button onClick={() => navigate(config.backPath)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium mb-6 transition-colors">
            <FaArrowLeft /> Retour à {config.label}
          </button>
          <div className={`bg-gradient-to-r ${config.gradient} rounded-3xl p-8 text-white shadow-2xl`}>
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-4xl backdrop-blur-sm">
                {config.emoji}
              </div>
              <div>
                <p className="text-white/80 text-sm font-medium uppercase tracking-widest mb-1">{config.label}</p>
                <h1 className="text-3xl md:text-4xl font-extrabold">Ajouter un projet</h1>
                <p className="text-white/70 mt-1 text-sm">Remplissez le formulaire pour publier ce projet</p>
              </div>
            </div>
          </div>
        </motion.div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-8">

            {/* Section 1 : Infos */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
                <span className="text-2xl">📋</span> Informations générales
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Titre du projet <span className="text-red-500">*</span></label>
                  <input type="text" value={form.title} onChange={e => setField('title', e.target.value)}
                    placeholder="Ex : Tour Horizons" className={iCls(errors.title)} />
                  {errors.title && <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1"><FaExclamationCircle size={12}/>{errors.title}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Secteur / Spécialité <span className="text-red-500">*</span></label>
                  <input list={`hints-${secteur}`} value={form.sector} onChange={e => setField('sector', e.target.value)}
                    placeholder="Ex : Génie Civil…" className={iCls(errors.sector)} />
                  <datalist id={`hints-${secteur}`}>
                    {config.sectorHints.map(h => <option key={h} value={h} />)}
                  </datalist>
                  {errors.sector && <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1"><FaExclamationCircle size={12}/>{errors.sector}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Localisation <span className="text-red-500">*</span></label>
                  <input type="text" value={form.location} onChange={e => setField('location', e.target.value)}
                    placeholder="Ex : Kinshasa, DRC" className={iCls(errors.location)} />
                  {errors.location && <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1"><FaExclamationCircle size={12}/>{errors.location}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Année</label>
                  <select value={form.year} onChange={e => setField('year', e.target.value)} className={iCls()}>
                    {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Statut</label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {STATUTS.map(s => (
                      <button type="button" key={s} onClick={() => setField('status', s)}
                        className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all ${
                          form.status === s ? statusCls(s) + ' border-transparent shadow scale-105' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                        }`}>{s}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Description <span className="text-red-500">*</span></label>
                  <textarea value={form.description} onChange={e => setField('description', e.target.value)}
                    rows={4} placeholder="Décrivez le projet…" className={iCls(errors.description) + ' resize-none'} />
                  {errors.description && <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1"><FaExclamationCircle size={12}/>{errors.description}</p>}
                </div>
              </div>
            </motion.div>

            {/* Section 2 : Détails */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
                <span className="text-2xl">📌</span> Détails techniques
              </h2>
              <p className="text-sm text-gray-500 mb-4">Ajoutez des points clés (budget, surface, certifications…)</p>
              <div className="space-y-3">
                {form.details.map((det, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3">
                    <span className="text-gray-400 font-bold w-5 text-center">•</span>
                    <input type="text" value={det} onChange={e => setDetail(i, e.target.value)}
                      placeholder={`Détail ${i + 1}`} className={iCls() + ' flex-1'} />
                    {form.details.length > 1 && (
                      <button type="button" onClick={() => removeDetail(i)}
                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <FaTrash size={14} />
                      </button>
                    )}
                  </motion.div>
                ))}
              </div>
              {form.details.length < 10 && (
                <button type="button" onClick={addDetail}
                  className="mt-4 flex items-center gap-2 text-gray-500 hover:text-gray-800 font-medium text-sm">
                  <FaPlus size={12} /> Ajouter un détail
                </button>
              )}
            </motion.div>

            {/* Section 3 : Images */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
                <span className="text-2xl">🖼️</span> Images
              </h2>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Image principale <span className="text-red-500">*</span></label>
              <div
                onDragOver={e => { e.preventDefault(); setDrag(true); }}
                onDragLeave={() => setDrag(false)}
                onDrop={e => { e.preventDefault(); setDrag(false); handleMain(e.dataTransfer.files[0]); }}
                onClick={() => mainRef.current?.click()}
                className={`mb-2 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${
                  dragActive ? 'border-blue-500 bg-blue-50' : errors.image ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50'
                }`}>
                {previewMain ? (
                  <div className="relative">
                    <img src={previewMain} alt="Aperçu" className="w-full h-60 object-cover rounded-2xl" />
                    <button type="button" onClick={e => { e.stopPropagation(); setPreviewMain(null); setField('image', null); }}
                      className="absolute top-3 right-3 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-red-100">
                      <FaTimes size={14} className="text-gray-700" />
                    </button>
                    <div className="absolute bottom-3 left-3 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                      <FaCheckCircle size={10} /> Sélectionnée
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-gray-200 flex items-center justify-center mb-4">
                      <FaImage className="text-gray-400" size={26} />
                    </div>
                    <p className="text-gray-700 font-semibold">Glissez une image ou cliquez</p>
                    <p className="text-gray-400 text-xs mt-1">PNG, JPG, WEBP</p>
                  </div>
                )}
              </div>
              <input ref={mainRef} type="file" accept="image/*" className="hidden" onChange={e => handleMain(e.target.files[0])} />
              {errors.image && <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1"><FaExclamationCircle size={12}/>{errors.image}</p>}

              <div className="mt-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Galerie <span className="text-gray-400 font-normal text-xs">(optionnel · max 8)</span>
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {previewGallery.map((img, i) => (
                    <div key={i} className="relative group aspect-square">
                      <img src={img} alt="" className="w-full h-full object-cover rounded-xl" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                        <button type="button" onClick={() => removeGalleryImg(i)}
                          className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-red-100">
                          <FaTimes size={12} className="text-gray-700" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {previewGallery.length < 8 && (
                    <button type="button" onClick={() => galleryRef.current?.click()}
                      className="aspect-square border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400 hover:border-blue-400 hover:text-blue-500 transition-all">
                      <FaPlus size={18} /><span className="text-xs mt-1">Ajouter</span>
                    </button>
                  )}
                </div>
                <input ref={galleryRef} type="file" accept="image/*" multiple className="hidden" onChange={e => handleGallery(e.target.files)} />
              </div>
            </motion.div>

            {/* Aperçu */}
            {(form.title || previewMain) && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
                  <span className="text-2xl">👁️</span> Aperçu de la carte
                </h2>
                <div className="max-w-xs mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
                  <div className="relative h-44 overflow-hidden bg-gray-100">
                    {previewMain
                      ? <img src={previewMain} alt="" className="w-full h-full object-cover" />
                      : <div className="w-full h-full flex items-center justify-center text-4xl">{config.emoji}</div>
                    }
                    <div className="absolute top-3 right-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusCls(form.status)}`}>{form.status}</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-blue-600 font-semibold">{form.sector || 'Secteur'}</p>
                    <h3 className="font-bold text-gray-900 mt-1">{form.title || 'Titre'}</h3>
                    <p className="text-gray-500 text-xs mt-1">{form.location || 'Localisation'} • {form.year}</p>
                    <p className="text-gray-600 text-sm mt-2 line-clamp-2">{form.description || 'Description…'}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Boutons */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button type="button" onClick={handleReset}
                className="w-full sm:w-auto px-8 py-3 rounded-xl border-2 border-gray-300 text-gray-600 font-semibold hover:border-red-400 hover:text-red-500 hover:bg-red-50 transition-all">
                Réinitialiser
              </button>
              <motion.button type="submit" disabled={isSubmitting}
                whileTap={{ scale: 0.97 }} whileHover={{ scale: 1.02 }}
                className={`w-full sm:w-auto px-10 py-3 rounded-xl font-bold text-white shadow-xl flex items-center justify-center gap-3 bg-gradient-to-r ${
                  isSubmitting ? 'opacity-60 cursor-not-allowed ' + config.gradient : config.gradient
                }`}>
                {isSubmitting
                  ? <><svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>Publication...</>
                  : <><FaPlus /> Publier le projet</>
                }
              </motion.button>
            </motion.div>

          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSecteurProject;



import React, { createContext, useContext, useState } from 'react';
import * as images from '../../assets/images';

const SecteurContext = createContext();

// ─── Données initiales par secteur ─────────────────────────
const initialData = {
  architecture: [
    {
      id: 1,
      title: 'Tour Horizons',
      category: 'architecture',
      sector: 'Architecture & BIM',
      location: 'Paris, France',
      year: '2024',
      status: 'Terminé',
      description: 'Complexe de bureaux innovant de 25 étages avec conception bioclimatique et intégration BIM avancée.',
      image: images.projet1,
      details: ['Surface : 45,000 m²', 'Budget : 85M €', 'Certification : HQE, BREEAM', "Maître d'ouvrage : Groupe Horizon"],
      images: [images.projet1, images.real9, images.hero],
    },
    {
      id: 2,
      title: 'ÉcoQuartier des Rives',
      category: 'architecture',
      sector: 'Urbanisme',
      location: 'Bordeaux, France',
      year: '2024',
      status: 'Terminé',
      description: "Écoquartier de 15 hectares mêlant logements, commerces et espaces verts.",
      image: images.projetE,
      details: ["1,200 logements", "25,000 m² d'espaces verts", "Certification ÉcoQuartier", "Maîtrise d'ouvrage : Ville de Bordeaux"],
      images: [images.projetE, images.arch11, images.real],
    },
  ],
  btp: [
    {
      id: 1,
      title: 'Pont de la Liberté',
      category: 'btp',
      sector: 'Génie Civil',
      location: 'Lyon, France',
      year: '2023',
      status: 'En cours',
      description: "Pont haubané de 450m franchissant le Rhône avec structure mixte acier-béton.",
      image: images.real2,
      details: ['Longueur : 450 m', 'Budget : 120M €', 'Hauteur des pylônes : 85 m', 'Portée principale : 220 m'],
      images: [images.real2, images.real2, images.real2],
    },
    {
      id: 2,
      title: 'Centre Sportif Olympia',
      category: 'btp',
      sector: 'Construction',
      location: 'Kinshasa, DRC',
      year: '2024',
      status: 'Terminé',
      description: 'Centre sportif multifonctions avec piscine olympique et complexe de salles de sport.',
      image: images.real3,
      details: ['Surface : 12,000 m²', 'Budget : 35M €', '5,000 places', 'Livraison : Avril 2024'],
      images: [images.real3, images.real3, images.real3],
    },
  ],
  transport: [
    {
      id: 1,
      title: 'Échangeur Autoroutier',
      category: 'transport',
      sector: 'Infrastructure routière',
      location: 'Kasangulu, DRC',
      year: '2024',
      status: 'Terminé',
      description: "Échangeur autoroutier complexe à 4 niveaux fluidifiant le trafic.",
      image: images.real3,
      details: ["4 niveaux d'échange", '8 bretelles de liaison', '50,000 véh./jour', '12 km de voies nouvelles'],
      images: [images.real3, images.real3, images.real3],
    },
    {
      id: 2,
      title: 'Terminal Portuaire',
      category: 'transport',
      sector: 'Infrastructure maritime',
      location: 'Matadi, DRC',
      year: '2023',
      status: 'Terminé',
      description: 'Terminal portuaire modernisé avec quais automatisés et zone logistique intégrée.',
      image: images.real4,
      details: ['Capacité : 500,000 EVP/an', 'Budget : 200M €', 'Surface : 80 ha', '3 nouveaux postes à quai'],
      images: [images.real4, images.real4, images.real4],
    },
  ],
  elevage: [
    {
      id: 1,
      title: 'Ferme Intelligente',
      category: 'elevage',
      sector: 'Élevage moderne',
      location: 'Normandie, DRC',
      year: '2024',
      status: 'Terminé',
      description: 'Ferme laitière 4.0 avec robots de traite, monitoring connecté et gestion automatisée.',
      image: images.real4,
      details: ['500 vaches laitières', '8 robots de traite', '100% énergie renouvelable', 'Production : 12,000L/jour'],
      images: [images.real4, images.real4, images.real4],
    },
    {
      id: 2,
      title: 'Élevage Avicole Premium',
      category: 'elevage',
      sector: 'Aviculture',
      location: 'Lubumbashi, DRC',
      year: '2023',
      status: 'Terminé',
      description: 'Complexe avicole moderne avec système de contrôle climatique et alimentation automatisée.',
      image: images.real5,
      details: ['50,000 poulets/cycle', 'Système IoT', 'Autonomie alimentaire : 95%', 'Emplois créés : 40'],
      images: [images.real5, images.real5, images.real5],
    },
  ],
  pisciculture: [
    {
      id: 1,
      title: 'Ferme Aquacole',
      category: 'pisciculture',
      sector: 'Pisciculture',
      location: 'DRC',
      year: '2023',
      status: 'En cours',
      description: "Ferme aquacole en circuit fermé avec système de filtration avancé et monitoring IoT.",
      image: images.real5,
      details: ['Production : 200t/an', '20 bassins de croissance', 'Système RAS', 'Certification Bio'],
      images: [images.real5, images.real5, images.real5],
    },
    {
      id: 2,
      title: 'Pisciculture Lacustre',
      category: 'pisciculture',
      sector: 'Aquaculture',
      location: 'Lac Kivu, DRC',
      year: '2024',
      status: 'Terminé',
      description: 'Installation de cages flottantes sur le lac Kivu pour la production de tilapia.',
      image: images.real6,
      details: ['30 cages flottantes', 'Production : 150t/an', 'Espèce : Tilapia & Capitaine', 'Emplois : 25'],
      images: [images.real6, images.real6, images.real6],
    },
  ],
  digital: [
    {
      id: 1,
      title: 'Plateforme Digitale Innov',
      category: 'digital',
      sector: 'Transformation digitale',
      location: 'Limete DRC',
      year: '2024',
      status: 'Terminé',
      description: "Plateforme de gestion intégrée pour le suivi de projets d'ingénierie.",
      image: images.real6,
      details: ['500 utilisateurs', '1000+ projets gérés', 'Temps de traitement : -60%', 'ROI : +150%'],
      images: [images.real6, images.real6, images.real6],
    },
    {
      id: 2,
      title: 'Système SCADA Industriel',
      category: 'digital',
      sector: 'Automatisation',
      location: 'Kinshasa, DRC',
      year: '2023',
      status: 'Terminé',
      description: "Déploiement d'un système SCADA pour la supervision en temps réel d'une usine de production.",
      image: images.real9,
      details: ['200 capteurs connectés', 'Supervision 24h/24', 'Réduction des pannes : -70%', 'ROI : 18 mois'],
      images: [images.real9, images.real9, images.real9],
    },
  ],
};

export const SecteurProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    try {
      const stored = localStorage.getItem('secteurs_db');
      if (stored) {
        const parsed = JSON.parse(stored);
        const merged = { ...initialData };
        Object.keys(parsed).forEach(secteur => {
          const added = (parsed[secteur] || []).filter(p => p.id > 100);
          merged[secteur] = [...(initialData[secteur] || []), ...added];
        });
        return merged;
      }
    } catch (e) {}
    return initialData;
  });

  const persist = (updated) => {
    const toStore = {};
    Object.keys(updated).forEach(secteur => {
      toStore[secteur] = updated[secteur].filter(p => p.id > 100);
    });
    localStorage.setItem('secteurs_db', JSON.stringify(toStore));
  };

  const addProject = (secteur, newProject) => {
    const id = Date.now();
    const project = { ...newProject, id, category: secteur };
    setData(prev => {
      const updated = {
        ...prev,
        [secteur]: [...(prev[secteur] || []), project],
      };
      persist(updated);
      return updated;
    });
    return id;
  };

  const deleteProject = (secteur, id) => {
    setData(prev => {
      const updated = {
        ...prev,
        [secteur]: prev[secteur].filter(p => p.id !== id),
      };
      persist(updated);
      return updated;
    });
  };

  const getProjects = (secteur) => data[secteur] || [];

  return (
    <SecteurContext.Provider value={{ data, addProject, deleteProject, getProjects }}>
      {children}
    </SecteurContext.Provider>
  );
};

export const useSecteur = () => {
  const context = useContext(SecteurContext);
  if (!context) throw new Error('useSecteur must be used within a SecteurProvider');
  return context;
};

export default SecteurContext;



import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  FaDownload, FaTimes, FaExpand,
  FaChevronLeft, FaChevronRight, FaFilePdf,
  FaPlus, FaTrash,
} from 'react-icons/fa';
import * as images from '../../assets/images';
import { useSecteur } from '../../components/contexts/SecteurContext';

const SecteurPage = ({
  secteurKey,
  heroTitle,
  heroSubtitle,
  heroImages,
}) => {
  const navigate                       = useNavigate();
  const { getProjects, deleteProject } = useSecteur();
  const projects                       = getProjects(secteurKey);

  const [selectedProject, setSelected] = useState(null);
  const [lightboxImage,   setLightbox]  = useState(null);
  const [currentImageIndex, setCurrent] = useState(0);
  const [confirmDelete, setConfirm]     = useState(null);

  const downloadImage = (imgSrc, filename) => {
    const url = typeof imgSrc === 'string' ? imgSrc : imgSrc?.default || imgSrc;
    if (url && url.startsWith('data:')) {
      const a = document.createElement('a');
      a.href = url; a.download = filename || 'image.jpg';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      return;
    }
    fetch(url).then(r => r.blob()).then(blob => {
      const b = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = b; a.download = filename || 'image.jpg';
      document.body.appendChild(a); a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(b);
    }).catch(() => window.open(url, '_blank'));
  };

  const openLightbox = (project, index) => {
    setSelected(project);
    setLightbox(project.images[index]);
    setCurrent(index);
  };
  const closeLightbox = () => setLightbox(null);
  const nextImage = () => {
    if (!selectedProject) return;
    const i = (currentImageIndex + 1) % selectedProject.images.length;
    setCurrent(i); setLightbox(selectedProject.images[i]);
  };
  const prevImage = () => {
    if (!selectedProject) return;
    const i = (currentImageIndex - 1 + selectedProject.images.length) % selectedProject.images.length;
    setCurrent(i); setLightbox(selectedProject.images[i]);
  };
  const handleDelete = (id) => {
    deleteProject(secteurKey, id);
    setConfirm(null); setSelected(null);
  };

  return (
    <div className="min-h-screen pt-20">

      {/* Hero */}
      <section className="relative h-[550px] flex items-center justify-center overflow-hidden">
        <motion.div className="absolute top-0 left-0 w-1/2 h-full"
          animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}>
          <img src={heroImages[0]} alt="" className="w-full h-full object-cover" />
        </motion.div>
        <motion.div className="absolute top-0 right-0 w-1/2 h-full"
          animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 2 }}>
          <img src={heroImages[1]} alt="" className="w-full h-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4 max-w-3xl">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-4">{heroTitle}</motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl max-w-2xl mx-auto">{heroSubtitle}</motion.p>
        </div>
      </section>

      {/* Barre projets + bouton */}
      <section className="py-6 bg-white shadow-sm">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <p className="text-sm text-gray-500">{projects.length} projet{projects.length !== 1 ? 's' : ''}</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
            onClick={() => navigate(`/addSecteurProject/${secteurKey}`)}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-sm hover:from-blue-700 hover:to-purple-700 shadow-md transition-all">
            <FaPlus size={12} /> Ajouter un projet
          </motion.button>
        </div>
      </section>

      {/* Grille */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {projects.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🔍</p>
              <p className="text-xl font-semibold text-gray-600 mb-2">Aucun projet pour l'instant</p>
              <button onClick={() => navigate(`/addSecteurProject/${secteurKey}`)}
                className="mt-4 inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:opacity-90 transition-all">
                <FaPlus /> Ajouter le premier projet
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <motion.div key={project.id}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }} viewport={{ once: true }}
                  className="group cursor-pointer relative"
                  onClick={() => setSelected(project)}>
                  {project.id > 100 && (
                    <button onClick={e => { e.stopPropagation(); setConfirm(project.id); }}
                      className="absolute top-3 left-3 z-10 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors shadow-lg opacity-0 group-hover:opacity-100">
                      <FaTrash size={12} />
                    </button>
                  )}
                  <div className="relative overflow-hidden rounded-xl shadow-lg">
                    <img src={project.image} alt={project.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        project.status === 'Terminé' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'
                      }`}>{project.status}</span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <div className="p-6 text-white">
                        <p className="text-sm mb-1 text-blue-300">{project.sector}</p>
                        <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                        <p className="text-sm mb-3 text-gray-300">{project.location} • {project.year}</p>
                        <button className="text-blue-400 hover:text-blue-300 text-sm font-semibold">Voir détails →</button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Modal détail */}
      <AnimatePresence>
        {selectedProject && !lightboxImage && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
            onClick={() => setSelected(null)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }} transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}>
              <div className="relative">
                <button onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100">
                  <FaTimes />
                </button>
                <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-80 object-cover rounded-t-2xl" />
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="text-sm text-blue-600 font-semibold">{selectedProject.sector}</span>
                      <h2 className="text-3xl font-bold mt-2">{selectedProject.title}</h2>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      selectedProject.status === 'Terminé' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>{selectedProject.status}</span>
                  </div>
                  <p className="text-gray-600 mb-6">{selectedProject.description}</p>
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div><p className="text-sm text-gray-500">Localisation</p><p className="font-semibold">{selectedProject.location}</p></div>
                    <div><p className="text-sm text-gray-500">Année</p><p className="font-semibold">{selectedProject.year}</p></div>
                  </div>
                  {selectedProject.details?.length > 0 && (
                    <div className="mb-8">
                      <h3 className="text-xl font-bold mb-4">Détails du projet</h3>
                      <ul className="space-y-2">
                        {selectedProject.details.map((d, i) => (
                          <li key={i} className="flex items-start"><span className="text-blue-600 mr-2">•</span>{d}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {selectedProject.images?.length > 0 && (
                    <div className="mb-8">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold">Galerie</h3>
                        <span className="text-sm text-gray-500">{selectedProject.images.length} images</span>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        {selectedProject.images.map((img, i) => (
                          <div key={i} className="relative group">
                            <img src={img} alt="" className="w-full h-24 object-cover rounded-lg cursor-pointer"
                              onClick={() => openLightbox(selectedProject, i)} />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                              <button onClick={e => { e.stopPropagation(); openLightbox(selectedProject, i); }}
                                className="p-2 bg-white rounded-full hover:bg-gray-200"><FaExpand size={14} className="text-gray-800" /></button>
                              <button onClick={e => { e.stopPropagation(); downloadImage(img, `${selectedProject.title}-${i+1}.jpg`); }}
                                className="p-2 bg-white rounded-full hover:bg-gray-200"><FaDownload size={14} className="text-gray-800" /></button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-3 items-center">
                    <button onClick={() => downloadImage(selectedProject.image, `${selectedProject.title}-fiche.pdf`)}
                      className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      <FaFilePdf className="mr-2" /> Télécharger la fiche (PDF)
                    </button>
                    {selectedProject.id > 100 && (
                      <button onClick={() => setConfirm(selectedProject.id)}
                        className="flex items-center px-6 py-3 bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 transition-colors">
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
        {lightboxImage && selectedProject && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95" onClick={closeLightbox}>
            <div className="relative w-full h-full flex items-center justify-center">
              <button onClick={closeLightbox}
                className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30">
                <FaTimes className="text-white" size={24} />
              </button>
              {selectedProject.images.length > 1 && (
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
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4 bg-black/50 backdrop-blur-sm rounded-full px-6 py-3">
                <button onClick={() => downloadImage(lightboxImage, `${selectedProject.title}-${currentImageIndex+1}.jpg`)}
                  className="text-white hover:text-blue-400 transition-colors flex items-center gap-2">
                  <FaDownload /> Télécharger
                </button>
                <span className="text-white">{currentImageIndex + 1} / {selectedProject.images.length}</span>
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
            onClick={() => setConfirm(null)}>
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }} transition={{ type: 'spring', damping: 20 }}
              className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl" onClick={e => e.stopPropagation()}>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaTrash className="text-red-500" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Supprimer ce projet ?</h3>
                <p className="text-gray-500 text-sm mb-6">Cette action est irréversible.</p>
                <div className="flex gap-3">
                  <button onClick={() => setConfirm(null)}
                    className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold hover:bg-gray-50">
                    Annuler
                  </button>
                  <button onClick={() => handleDelete(confirmDelete)}
                    className="flex-1 px-4 py-3 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700">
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

// ╔══════════════════════════════════════════════════════════════╗
// ║           ZONE À PERSONNALISER PAR SECTEUR                  ║
// ║  Pour chaque page, modifiez uniquement les 4 props :        ║
// ║  • secteurKey  → identifiant unique (doit correspondre      ║
// ║                  à la clé dans SecteurContext)              ║
// ║  • heroTitle   → titre affiché dans le hero                 ║
// ║  • heroSubtitle→ sous-titre affiché dans le hero            ║
// ║  • heroImages  → [imageGauche, imageDroite] du hero         ║
// ╚══════════════════════════════════════════════════════════════╝

// ─────────────────────────────────────────────────────────────
// 🏛️  PAGE : ARCHITECTURE
// ─────────────────────────────────────────────────────────────
export const Architecture = () => (
  <SecteurPage
    secteurKey="architecture"                        // ← clé du contexte
    heroTitle="Architecture & BIM"                   // ← titre du hero
    heroSubtitle="Des conceptions innovantes qui allient esthétique, fonctionnalité et durabilité"  // ← sous-titre
    heroImages={[images.real, images.real]}          // ← [img gauche, img droite]
  />
);

// ─────────────────────────────────────────────────────────────
// 🏗️  PAGE : BTP
// ─────────────────────────────────────────────────────────────
export const Btp = () => (
  <SecteurPage
    secteurKey="btp"                                 // ← clé du contexte
    heroTitle="BTP & Génie Civil"                    // ← titre du hero
    heroSubtitle="Des ouvrages solides, durables et conçus avec les meilleures technologies"  // ← sous-titre
    heroImages={[images.real2, images.real3]}        // ← [img gauche, img droite]
  />
);

// ─────────────────────────────────────────────────────────────
// 🛣️  PAGE : TRANSPORT
// ─────────────────────────────────────────────────────────────
export const Transport = () => (
  <SecteurPage
    secteurKey="transport"                           // ← clé du contexte
    heroTitle="Transport & Infrastructures"          // ← titre du hero
    heroSubtitle="Des infrastructures qui connectent les territoires et fluidifient les échanges"  // ← sous-titre
    heroImages={[images.real3, images.real4]}        // ← [img gauche, img droite]
  />
);

// ─────────────────────────────────────────────────────────────
// 🐄  PAGE : ÉLEVAGE
// ─────────────────────────────────────────────────────────────
export const Elevage = () => (
  <SecteurPage
    secteurKey="elevage"                             // ← clé du contexte
    heroTitle="Élevage"                              // ← titre du hero
    heroSubtitle="Des solutions modernes pour une agriculture connectée et productive"  // ← sous-titre
    heroImages={[images.real4, images.real5]}        // ← [img gauche, img droite]
  />
);

// ─────────────────────────────────────────────────────────────
// 🐟  PAGE : PISCICULTURE
// ─────────────────────────────────────────────────────────────
export const Pisciculture = () => (
  <SecteurPage
    secteurKey="pisciculture"                        // ← clé du contexte
    heroTitle="Pisciculture"                         // ← titre du hero
    heroSubtitle="Des systèmes aquacoles durables et performants"  // ← sous-titre
    heroImages={[images.real5, images.real6]}        // ← [img gauche, img droite]
  />
);

// ─────────────────────────────────────────────────────────────
// 💻  PAGE : DIGITAL
// ─────────────────────────────────────────────────────────────
export const Digital = () => (
  <SecteurPage
    secteurKey="digital"                             // ← clé du contexte
    heroTitle="Digital & IT"                         // ← titre du hero
    heroSubtitle="La transformation digitale au service de vos projets d'ingénierie"  // ← sous-titre
    heroImages={[images.real6, images.real9]}        // ← [img gauche, img droite]
  />
);

export default Architecture;
