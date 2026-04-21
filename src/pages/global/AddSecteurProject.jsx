import React, { useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  FaImage, FaCheckCircle, FaExclamationCircle,
  FaArrowLeft, FaTimes, FaTrash, FaPlus,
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

  const [form, setForm]                     = useState(defaultForm);
  const [errors, setErrors]                 = useState({});
  const [toast, setToast]                   = useState(null);
  const [isSubmitting, setSubmit]           = useState(false);
  const [previewMain, setPreviewMain]       = useState(null);
  const [previewGallery, setPreviewGallery] = useState([]);
  const [dragActive, setDrag]               = useState(false);
  const mainRef    = useRef();
  const galleryRef = useRef();
  const toastTimer = useRef(null);
  // ✅ flag pour éviter tout setState après navigation
  const unmounted  = useRef(false);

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

  const showToast = (type, message) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    if (unmounted.current) return;
    setToast({ type, message });
    toastTimer.current = setTimeout(() => {
      if (!unmounted.current) setToast(null);
    }, type === 'success' ? 2500 : 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      showToast('error', 'Corrigez les erreurs.');
      return;
    }
    setSubmit(true);
    try {
      await addProject({
        ...form,
        category: secteur,
        details: form.details.filter(d => d.trim()),
        images: form.images.length ? form.images : [form.image],
      });
      // ✅ Naviguer IMMÉDIATEMENT sans setTimeout
      // On marque unmounted avant de naviguer pour éviter tout setState résiduel
      unmounted.current = true;
      navigate(config.backPath);
    } catch (err) {
      console.error(err);
      if (!unmounted.current) {
        setSubmit(false);
        showToast('error', 'Erreur lors de la publication. Réessayez.');
      }
    }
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

      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px) translateX(-50%); }
          to   { opacity: 1; transform: translateY(0)     translateX(-50%); }
        }
        .toast-enter { animation: slideDown 0.3s ease forwards; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .spinner {
          display: inline-block;
          width: 18px; height: 18px;
          border: 3px solid rgba(255,255,255,0.4);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          flex-shrink: 0;
        }
      `}</style>

      {/* Toast */}
      {toast && (
        <div className={`toast-enter fixed top-6 left-1/2 z-[100] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl text-white font-semibold text-sm ${toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
          {toast.type === 'success' ? <FaCheckCircle size={18} /> : <FaExclamationCircle size={18} />}
          {toast.message}
        </div>
      )}

      <div className="container mx-auto px-4 max-w-4xl">

        {/* Header */}
        <div className="mb-10">
          <button
            onClick={() => navigate(config.backPath)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium mb-6 transition-colors"
          >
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
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-8">

            {/* Section 1 : Infos */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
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
            </div>

            {/* Section 2 : Détails */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
                <span className="text-2xl">📌</span> Détails techniques
              </h2>
              <p className="text-sm text-gray-500 mb-4">Ajoutez des points clés (budget, surface, certifications…)</p>
              <div className="space-y-3">
                {form.details.map((det, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-gray-400 font-bold w-5 text-center">•</span>
                    <input type="text" value={det} onChange={e => setDetail(i, e.target.value)}
                      placeholder={`Détail ${i + 1}`} className={iCls() + ' flex-1'} />
                    {form.details.length > 1 && (
                      <button type="button" onClick={() => removeDetail(i)}
                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <FaTrash size={14} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
              {form.details.length < 10 && (
                <button type="button" onClick={addDetail}
                  className="mt-4 flex items-center gap-2 text-gray-500 hover:text-gray-800 font-medium text-sm">
                  <FaPlus size={12} /> Ajouter un détail
                </button>
              )}
            </div>

            {/* Section 3 : Images */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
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
                    <div key={`gp-${i}`} className="relative group aspect-square">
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
            </div>

            {/* Aperçu carte */}
            {(form.title || previewMain) && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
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
              </div>
            )}

            {/* Boutons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button type="button" onClick={handleReset}
                className="w-full sm:w-auto px-8 py-3 rounded-xl border-2 border-gray-300 text-gray-600 font-semibold hover:border-red-400 hover:text-red-500 hover:bg-red-50 transition-all">
                Réinitialiser
              </button>

              {/* ✅ FIX : spinner CSS pur, pas de SVG React, pas d'icône FaPlus */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full sm:w-auto px-10 py-3 rounded-xl font-bold text-white shadow-xl flex items-center justify-center gap-3 bg-gradient-to-r transition-all ${
                  isSubmitting
                    ? 'opacity-70 cursor-not-allowed ' + config.gradient
                    : config.gradient
                }`}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner" />
                    Publication...
                  </>
                ) : (
                  'Publier le projet'
                )}
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSecteurProject;