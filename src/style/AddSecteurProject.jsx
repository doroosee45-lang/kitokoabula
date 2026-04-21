/**
 * AddSecteurProject.jsx  ← version API (remplace l'original)
 *
 * Changements par rapport à l'original :
 *   1. Suppression de fileToBase64 — les fichiers sont envoyés tels quels
 *   2. addProject reçoit (secteur, formData, imageFile, galleryFiles)
 *   3. Les previews utilisent URL.createObjectURL() — pas de base64
 *   4. Nettoyage des URL.createObjectURL à la réinitialisation
 *
 * Tout le reste (UI, validation, animations) est strictement identique.
 */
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

const defaultForm = {
  title: '', sector: '', location: '',
  year: String(CURR_YEAR), status: 'En cours', description: '', details: [''],
};

const AddSecteurProject = () => {
  const { secteur }    = useParams();
  const navigate       = useNavigate();
  const { addProject } = useSecteur();
  const config         = SECTEUR_CONFIG[secteur];

  const [form, setForm]         = useState(defaultForm);
  const [errors, setErrors]     = useState({});
  const [toast, setToast]       = useState(null);
  const [isSubmitting, setSubmit] = useState(false);

  // ← Changement : on garde les objets File, plus de base64
  const [mainFile,         setMainFile]         = useState(null);
  const [previewMain,      setPreviewMain]       = useState(null);   // URL.createObjectURL
  const [galleryFiles,     setGalleryFiles]      = useState([]);     // File[]
  const [previewGallery,   setPreviewGallery]    = useState([]);     // URL.createObjectURL[]

  const [dragActive, setDrag] = useState(false);
  const mainRef    = useRef();
  const galleryRef = useRef();

  if (!config) { navigate('/'); return null; }

  const setField     = (f, v) => { setForm(p => ({ ...p, [f]: v })); setErrors(e => ({ ...e, [f]: undefined })); };
  const setDetail    = (i, v) => { const a = [...form.details]; a[i] = v; setField('details', a); };
  const addDetail    = ()     => setField('details', [...form.details, '']);
  const removeDetail = (i)   => setField('details', form.details.filter((_, idx) => idx !== i));

  // ── Image principale ────────────────────────────────────
  const handleMain = (file) => {
    if (!file) return;
    if (previewMain) URL.revokeObjectURL(previewMain);        // libérer l'ancienne URL
    const url = URL.createObjectURL(file);
    setMainFile(file);
    setPreviewMain(url);
    setErrors(e => ({ ...e, image: undefined }));
  };

  // ── Galerie ─────────────────────────────────────────────
  const handleGallery = (files) => {
    const arr = Array.from(files).slice(0, 8 - galleryFiles.length);
    const urls = arr.map(f => URL.createObjectURL(f));
    setGalleryFiles(p => [...p, ...arr]);
    setPreviewGallery(p => [...p, ...urls]);
  };

  const removeGalleryImg = (i) => {
    URL.revokeObjectURL(previewGallery[i]);
    setGalleryFiles(p => p.filter((_, idx) => idx !== i));
    setPreviewGallery(p => p.filter((_, idx) => idx !== i));
  };

  // ── Validation (identique à l'original) ─────────────────
  const validate = () => {
    const e = {};
    if (!form.title.trim())       e.title       = 'Le titre est requis';
    if (!form.sector.trim())      e.sector      = 'Le secteur est requis';
    if (!form.location.trim())    e.location    = 'La localisation est requise';
    if (!form.description.trim()) e.description = 'La description est requise';
    if (!mainFile)                e.image       = "L'image principale est requise";
    return e;
  };

  // ── Soumission ── seul vrai changement fonctionnel ──────
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); showToast('error', 'Corrigez les erreurs.'); return; }
    setSubmit(true);
    try {
      // addProject(secteur, formData, imageFile, galleryFiles)
      await addProject(
        secteur,
        { ...form, details: form.details.filter(d => d.trim()) },
        mainFile,
        galleryFiles,
      );
      showToast('success', 'Projet publié avec succès !');
      setTimeout(() => navigate(config.backPath), 2000);
    } catch (err) {
      showToast('error', err.message || 'Erreur. Réessayez.');
    } finally {
      setSubmit(false);
    }
  };

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), type === 'success' ? 2500 : 4000);
  };

  const handleReset = () => {
    setForm(defaultForm); setErrors({});
    if (previewMain) URL.revokeObjectURL(previewMain);
    previewGallery.forEach(u => URL.revokeObjectURL(u));
    setMainFile(null); setPreviewMain(null);
    setGalleryFiles([]); setPreviewGallery([]);
  };

  const statusCls = (s) => ({
    'Terminé':    'bg-green-100 text-green-700',
    'En cours':   'bg-yellow-100 text-yellow-700',
    'En attente': 'bg-gray-100 text-gray-600',
    'Annulé':     'bg-red-100 text-red-600',
  }[s] || 'bg-blue-100 text-blue-700');

  const iCls = (error) =>
    `w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 text-gray-800 bg-gray-50 focus:bg-white focus:outline-none focus:ring-0 ${
      error ? 'border-red-400' : 'border-gray-200 focus:border-blue-500'
    }`;

  // ── Rendu identique à l'original ────────────────────────
  return (
    <div className="min-h-screen pt-20 pb-16 bg-gradient-to-br from-gray-50 to-gray-100">

      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: -60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -60 }}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl text-white font-semibold text-sm ${
              toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'
            }`}>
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
                        }`}>{s}</button>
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
                    <button type="button"
                      onClick={e => { e.stopPropagation(); URL.revokeObjectURL(previewMain); setPreviewMain(null); setMainFile(null); }}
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
                    <p className="text-gray-400 text-xs mt-1">PNG, JPG, WEBP — max 10 MB</p>
                  </div>
                )}
              </div>
              <input ref={mainRef} type="file" accept="image/*" className="hidden"
                onChange={e => handleMain(e.target.files[0])} />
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
                <input ref={galleryRef} type="file" accept="image/*" multiple className="hidden"
                  onChange={e => handleGallery(e.target.files)} />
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
                  isSubmitting ? 'opacity-60 cursor-not-allowed ' : ''
                }${config.gradient}`}>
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
